<?php

require_once __DIR__ . '/api/config.php';

try {
    $conn = getDbConnection();
    echo "Database connection successful!";
    $conn->close();
} catch (Exception $e) {
    echo "Database connection failed: " . $e->getMessage();
}
?>