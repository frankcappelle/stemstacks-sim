<?php
header('Content-Type: application/json');
require 'db_config.php';

$response = ['status' => 'error', 'message' => 'An unknown error occurred.'];
$name = $_GET['name'] ?? '';

if (empty($name)) {
    $response['message'] = 'Block name required.';
    echo json_encode($response);
    exit;
}

try {
    $sql = "SELECT * FROM block_help WHERE block_name = ?";
    $stmt = $conn->prepare($sql);
    
    if (false === $stmt) {
        $response['message'] = 'SQL prepare failed: '. $conn->error;
        echo json_encode($response);
        exit;
    }

    $stmt->bind_param("s", $name);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($row = $result->fetch_assoc()) {
        // Convert boolean types for JS
        $row['is_design_block'] = (bool)$row['is_design_block'];
        $row['is_build_tab'] = (bool)$row['is_build_tab'];
        $row['is_dictionary'] = (bool)$row['is_dictionary'];
        $row['is_setup'] = (bool)$row['is_setup'];
        $row['is_loop'] = (bool)$row['is_loop'];
        
        // Success
        $response['status'] = 'success';
        $response['data'] = $row;
        $response['message'] = ''; // Clear error message

    } else {
        $response['message'] = 'Block not found.';
    }

    $stmt->close();
    
} catch (Exception $e) {
    $response['message'] = 'Database error: ' . $e->getMessage();
}

$conn->close();
echo json_encode($response);
?>