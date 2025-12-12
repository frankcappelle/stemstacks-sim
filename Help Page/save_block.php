<?php
// FOR DEBUGGING ONLY - Remove or comment out in production
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');

/**
 * A central error handler to ensure we always output valid JSON.
 */
function handle_error($message) {
    // Check if headers have already been sent
    if (!headers_sent()) {
        header('Content-Type: application/json');
    }
    echo json_encode(['status' => 'error', 'message' => $message]);
    exit;
}

// 1. Check for db_config.php
if (!file_exists('db_config.php')) {
    handle_error("Critical Error: db_config.php not found. Please check the file path.");
}
require 'db_config.php';

// 2. Check the database connection itself (from db_config.php)
if ($conn->connect_error) {
    handle_error("Connection failed: " . $conn->connect_error);
}

// 3. Get and validate JSON payload
$data = json_decode(file_get_contents('php://input'), true);

if ($data === null && json_last_error() !== JSON_ERROR_NONE) {
    handle_error('Invalid JSON data received. ' . json_last_error_msg());
}

// 4. Validate required fields
$block_name = $data['block_name'] ?? '';
if (empty($block_name)) {
    handle_error('Block Name is required.');
}

$id = $data['id'] ?? null;

// Wrap all database logic in a try...catch for safety
try {
    // 5. Prepare data for binding
    $params = [
        $data['block_name'] ?? '',
        $data['workspace_name'] ?? '',
        $data['workspace_img_url'] ?: null,
        $data['category1_name'] ?? '',
        $data['category1_img_url'] ?: null,
        $data['category2_name'] ?: null,
        $data['category2_img_url'] ?: null,
        $data['block_image_url'] ?? '',
        $data['description'] ?? '',
        $data['additional_info'] ?? '',
        !empty($data['is_design_block']) ? 1 : 0,
        !empty($data['is_dictionary']) ? 1 : 0,
        !empty($data['is_setup']) ? 1 : 0,
        !empty($data['is_loop']) ? 1 : 0,
        !empty($data['is_build_tab']) ? 1 : 0, // NEW
        $data['search_keywords'] ?: null
    ];
    $types = "ssssssssssiiiiis"; // NEW: 10 's', 5 'i', 1 's'

    if (empty($id)) {
        // INSERT new record
        $sql = "INSERT INTO block_help (
                    block_name, 
                    workspace_name, workspace_img_url, 
                    category1_name, category1_img_url, 
                    category2_name, category2_img_url, 
                    block_image_url, description, additional_info, 
                    is_design_block, is_dictionary, is_setup, is_loop, is_build_tab, 
                    search_keywords
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"; // NEW: Added ? and column
    } else {
        // UPDATE existing record
        $sql = "UPDATE block_help SET 
                    block_name = ?, 
                    workspace_name = ?, workspace_img_url = ?, 
                    category1_name = ?, category1_img_url = ?, 
                    category2_name = ?, category2_img_url = ?, 
                    block_image_url = ?, description = ?, additional_info = ?, 
                    is_design_block = ?, is_dictionary = ?, is_setup = ?, is_loop = ?, is_build_tab = ?, 
                    search_keywords = ?
                WHERE id = ?"; // NEW: Added is_build_tab = ?
        $types .= "i"; // Add integer type for id
        
        $params[] = (int)$id; // Add id to the parameters
    }

    // 6. Prepare and bind the statement
    $stmt = $conn->prepare($sql);
    if (false === $stmt) {
        handle_error('SQL prepare failed: ' . $conn->error);
    }

    $bind_result = $stmt->bind_param($types, ...$params);
    if (false === $bind_result) {
        handle_error('SQL bind_param failed: ' ' (' . $stmt->errno . ') ' . $stmt->error);
    }

    // 7. Execute and return result
    if ($stmt->execute()) {
        echo json_encode(['status' => 'success', 'message' => 'Block saved successfully.']);
    } else {
        handle_error('Database execution error: ' . $stmt->error);
    }

    $stmt->close();
    $conn->close();

} catch (Exception $e) {
    handle_error('An unexpected error occurred: ' . $e->getMessage());
}
?>