<?php

$admin_password = "Abhi@2004";
if(isset($_POST['password']) && $_POST['password'] === $admin_password) {
    echo "success";
} else {
    echo "error";
}
?>