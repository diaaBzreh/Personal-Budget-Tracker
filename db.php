<?php
$host = "localhost";
$user = "root";
$password = "";
$database = "personal_budget_tracker";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed"]));
}

$conn->set_charset("utf8");
?>