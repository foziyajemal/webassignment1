<?php
$conn = new mysqli("localhost", "root", "", "web_project");

if ($conn->connect_error) {
    die("Connection failed");
}
?>