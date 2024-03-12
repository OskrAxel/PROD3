<?php
session_start();

// Check if the user has a valid session token
if (!isset($_SESSION['session_token']) || !isset($_COOKIE['session_token']) || $_SESSION['session_token'] !== $_COOKIE['session_token']) {
  // If the user doesn't have a valid session token, redirect them to the login page
  header('Location: /login.php');
  exit;
}

// Display secure content
echo 'Welcome to the secure page!';
?>