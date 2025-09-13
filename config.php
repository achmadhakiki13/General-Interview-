<?php
// error_reporting(E_ALL ^ E_DEPRECATED);
// $h = "localhost";
// $u = "bvoicera";
// $p = "2015BVoice";
// $d = "bvoicera_interview";
// $con = @mysql_connect($h,$u,$p,$d) or die('Connect Failed');
// mysql_select_db($d) or die ("Databse tidak tersedia");

error_reporting(E_ALL & ~E_DEPRECATED); // Suppress deprecated warnings

$host = "localhost";
$username = "bvoicera";
$password = "2015BVoice";
$database = "bvoicera_interview";

// Create a MySQLi connection
$conn = new mysqli($host, $username, $password, $database);

// Check for a database connection error
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Select the database
if (!$conn->select_db($database)) {
    die("Database not available: " . $conn->error);
}
?>
