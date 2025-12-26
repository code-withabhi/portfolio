<?php
header('Content-Type: application/json');
require_once __DIR__ . '/config.php';
$conn = getDbConnection();
$result = $conn->query("SELECT * FROM products ORDER BY id DESC");
$products = [];
while($row = $result->fetch_assoc()) $products[] = $row;
echo json_encode($products);
?>