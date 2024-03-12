<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);
header("Access-Control-Allow-Origin: " . $_SERVER['HTTP_ORIGIN']);
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
session_start();

// Invalidar el token de sesión
session_unset();
session_destroy();

// Eliminar las cookies de sesión del navegador
setcookie('session_token', '', time() - 3600, '/');

// Devolver una respuesta JSON indicando que la sesión ha sido cerrada
echo json_encode(array('message' => 'Sesión cerrada'));
exit;