<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");

require_once '../DB/BD.php';
require_once 'apiP2.php';
$method = $_SERVER['REQUEST_METHOD'];

if($method == "GET") {
    $vector = array();
    $iduser=$_GET['id'];
    $api = new Api();
    $vector = $api->getPersonal($iduser);
    $json = json_encode($vector);
    echo $json;
}

if($method=="POST"){
    $json = null;
    $fecha = $_POST['fecha'];
    $api = new Api();
    $json = $api->addImagen($fecha);
    echo $json;
}

if($method=="DELETE"){
    $json = null;
    $id_doc = $_REQUEST['id_doc'];
    $api = new Api();
    $json = $api->deleteImagen($id_doc);
    echo $json;
}
?>