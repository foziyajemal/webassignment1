<?php
include("db.php");

$fname = $_POST['fname'];
$lname = $_POST['lname'];
$username = $_POST['username'];
$password = $_POST['password'];

$sql = "INSERT INTO users (fname, lname, username, password)
VALUES ('$fname','$lname','$username','$password')";

$conn->query($sql);

header("Location: login.html");
?>