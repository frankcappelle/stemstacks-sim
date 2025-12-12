<?php
// Database configuration
define('DB_HOST', 'synder.iad1-mysql-e2-13a.dreamhost.com'); // e.g., 'mysql.yourdomain.com'
define('DB_USER', 'stemstacks');
define('DB_PASS', 'Dillerktk3957');
define('DB_NAME', 'stemstackshelp');

// Create a new database connection
$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Set character set to UTF-8
$conn->set_charset("utf8mb4");
?>