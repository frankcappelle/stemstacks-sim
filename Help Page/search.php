<?php
header('Content-Type: application/json');
require 'db_config.php';

$query = '';
if (isset($_GET['q'])) {
    $query = $_GET['q'];
}

$response = ['status' => 'success', 'data' => []];

if (empty($query)) {
    // If no query, return all, grouped by category
    $sql = "SELECT * FROM block_help ORDER BY workspace_name, category1_name, category2_name, block_name";
    $stmt = $conn->prepare($sql);
} else {
    // Use FULLTEXT search for relevance
    $search_query = $query . '*';
    
    $sql = "SELECT *, 
            MATCH(block_name, description, search_keywords) AGAINST(? IN BOOLEAN MODE) AS relevance
            FROM block_help 
            WHERE MATCH(block_name, description, search_keywords) AGAINST(? IN BOOLEAN MODE)
            ORDER BY relevance DESC, workspace_name, category1_name, category2_name, block_name";
            
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ss", $search_query, $search_query);
}

try {
    $stmt->execute();
    $result = $stmt->get_result();
    
    while ($row = $result->fetch_assoc()) {
        // Convert boolean types for easier JS handling
        $row['is_design_block'] = (bool)$row['is_design_block'];
        $row['is_dictionary'] = (bool)$row['is_dictionary'];
        $row['is_setup'] = (bool)$row['is_setup'];
        $row['is_loop'] = (bool)$row['is_loop'];
        $response['data'][] = $row;
    }
    
    $stmt->close();
} catch (Exception $e) {
    $response['status'] = 'error';
    $response['message'] = $e->getMessage();
}

$conn->close();
echo json_encode($response);
?>
