<?php
require_once __DIR__ . '/config.php';
$conn = getDbConnection();

$id = $_POST['id'];
$name = $_POST['name'];
$description = $_POST['description'];
$image = $_POST['image'];
$price = $_POST['price'];
$demo = $_POST['demo'];
$link = $_POST['link'];

$stmt = $conn->prepare("UPDATE products SET name=?, description=?, image=?, price=?, demo=?, link=? WHERE id=?");
$stmt->bind_param("ssssssi", $name, $description, $image, $price, $demo, $link, $id);
$stmt->execute();

echo $stmt->affected_rows ? "success" : "error";
?>