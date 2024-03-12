<?php
session_start();

// Compruebe si el usuario tiene un token de sesión válido
if (!isset($_SESSION['session_token']) || !isset($_COOKIE['session_token']) || $_SESSION['session_token'] !== $_COOKIE['session_token']) {
// Si el usuario no tiene un token de sesión válido, lo redirige a la página de inicio de sesión
  header('Location: ./login.php');
  exit;
}

// Display secure content
echo '¡Bienvenido a la página segura!';
?>