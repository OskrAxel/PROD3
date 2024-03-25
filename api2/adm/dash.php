<?php

header('Access-Control-Allow-Origin: *');
    header("Access-Control-Allow-Headers: X-API-KEY, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Request-Method");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
    header("Allow: GET, POST, OPTIONS, PUT, DELETE");

include 'BD.php';

if(isset($_GET['METHOD'])){
    $method = $_GET['METHOD'];
    unset($_GET['METHOD']);

    switch ($method) {
        case 'FEC':
            $query="SELECT id_fech,fecha,fech_lit FROM fecha_ent ORDER BY id_fech DESC LIMIT 1";
            $resultado=metodoGet($query);
            header("Content-Type: application/json");
            echo json_encode($resultado->fetchAll());
            header("HTTP/1.1 200 OK");
            exit();
        case 'FINF':
            $query = "SELECT informe.nom_doc, informe.f_cargado, usuarios_bec.id_bec FROM informe 
                RIGHT JOIN usuarios_bec ON usuarios_bec.id_bec = informe.id_bec";
            $resultado = metodoGet($query);
            header("Content-Type: application/json");
            echo json_encode($resultado->fetchAll());
            http_response_code(200);
        
            exit();
        case 'LOG':
            $query = "SELECT * FROM `pru_lo`ORDER BY id_l DESC LIMIT 25";
            $resultado = metodoGet($query);
            header("Content-Type: application/json");
            echo json_encode($resultado->fetchAll());
            http_response_code(200);
            exit();
        default:
            header("HTTP/1.1 400 Bad Request");
            exit();
    }
}
?>