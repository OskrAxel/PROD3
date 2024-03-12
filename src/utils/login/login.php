<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);
header("Access-Control-Allow-Origin: " . $_SERVER['HTTP_ORIGIN']);
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");
session_start();
// Connect to the database
$db = new mysqli('localhost', 'root', '', 'bqef_2');

// Check if the user has submitted login credentials
if (isset($_POST['username']) && isset($_POST['password'])) {
  // Validate the user's credentials
  $username = $_POST['username'];
  $password = $_POST['password'];
  $query = "SELECT * FROM usuarios_bec WHERE id_bec = '$username' AND contrasena = '$password'";
  $result = $db->query($query);

  // If the user exists, generate a session token
  if ($result->num_rows > 0) {
    $session_token = bin2hex(random_bytes(32));
    $_SESSION['session_token'] = $session_token;
    setcookie('session_token', $session_token, time() + 60 * 60 * 24 * 30, '/');

    // Redirect the user to a secure page
    header('Location: /secure.php');
    exit;
  }
}

// Display the login form
echo json_encode(array('error' => 'Invalid username or password'));
exit;
?>