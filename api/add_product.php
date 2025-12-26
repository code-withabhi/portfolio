<?php
require_once __DIR__ . '/config.php';
$conn = getDbConnection();
$stmt = $conn->prepare("INSERT INTO products (name, description, image, price, demo, link) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssssss", $_POST['name'], $_POST['description'], $_POST['image'], $_POST['price'], $_POST['demo'], $_POST['link']);
$stmt->execute();
echo $stmt->affected_rows ? "success" : "error";
?>