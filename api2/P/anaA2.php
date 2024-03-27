<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");
require_once '../DB/BD.php';
require_once 'apiA2.php';
$method = $_SERVER['REQUEST_METHOD'];

if ($method === "GET" && isset($_GET['METHOD'])) {
    $api = new Api();
    $result = $api->getBec();
    $response = ['key' => $_GET['METHOD'], 'data' => $result];
    echo json_encode($response);
}