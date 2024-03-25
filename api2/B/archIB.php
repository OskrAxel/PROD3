<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Headers: X-API-KEY, Origin, Authorization,X-Requested-With, Content-Type, Accept, Access-Control-Request-Method");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
header("Allow: GET, POST, OPTIONS, PUT, DELETE");


require_once '../DB/BD.php';
require_once 'apiIB.php';
$method = $_SERVER['REQUEST_METHOD'];

if($method == "GET") {
    $vector = array();
    $api = new Api();
    $vector = $api->getImagenes();
    $json = json_encode($vector);
    echo $json;
}

if($method=="POST"){
    $json = null;
    $foto = (file_get_contents($_FILES['archivo_per']['tmp_name']));
    $id_bec=$_POST['id_bec'];
    $descripcion = $_POST['nom_usu'];
    $nom_doc = $_POST['nom_doc'];
    $usu_creacion=$_POST['usu_creacion'];
    $f_cargado = date('Y-m-d');
    $api = new Api();
    $json = $api->addImagen($descripcion,$foto,$nom_doc,$usu_creacion,$f_cargado,$id_bec);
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