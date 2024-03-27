<?php

    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST");
    header("Access-Control-Allow-Headers: Content-Type");

include '../DB/BD2.php';

if($_POST['METHOD']=='1BEC'){
    unset($_POST['METHOD']);
    $query="SELECT id,anio, count(*) AS Incritos FROM usuarios_bec 
    GROUP BY anio
    HAVING COUNT(*)>0";
    $resultado=metodoGet($query);
    echo json_encode($resultado->fetchAll()); 
    header("HTTP/1.1 200 OK");
    exit();
}

if($_POST['METHOD']=='CIUBEC'){
    unset($_POST['METHOD']);
    $query="SELECT count(*) AS region, ciudad FROM usuarios_bec 
    GROUP BY ciudad
    HAVING COUNT(*)>0";
    $resultado=metodoGet($query);
    echo json_encode($resultado->fetchAll()); 
    header("HTTP/1.1 200 OK");
    exit();
}

if($_POST['METHOD']=='BEC'){
    unset($_POST['METHOD']);
    $query="SELECT id,count(id) AS CBec, nombre from usuarios_bec";
    $resultado=metodoGet($query);
    echo json_encode($resultado->fetchAll()); 
    header("HTTP/1.1 200 OK");
    exit();
}

if($_POST['METHOD']=='PER'){
    unset($_POST['METHOD']);
    $query="SELECT id,count(id) AS CPer from usuarios_per";
    $resultado=metodoGet($query);
    echo json_encode($resultado->fetchAll()); 
    header("HTTP/1.1 200 OK");
    exit();
}

if($_POST['METHOD']=='FEC'){
    unset($_POST['METHOD']);
    $query="SELECT id_fech,fecha,fech_lit FROM fecha_ent ORDER BY id_fech DESC LIMIT 1";
    $resultado=metodoGet($query);
    echo json_encode($resultado->fetchAll()); 
    header("HTTP/1.1 200 OK");
    exit();
}

if($_POST['METHOD']=='INF'){
    unset($_POST['METHOD']);
    $query="SELECT id_doc,nom_usu,nom_doc,f_cargado,count(id_doc) AS CInf from informe";
    $resultado=metodoGet($query);
    echo json_encode($resultado->fetchAll()); 
    header("HTTP/1.1 200 OK");
    exit();
}

if($_POST['METHOD']=='FINF'){
    unset($_POST['METHOD']);
    $query="SELECT CONCAT(usuarios_bec.nombre,' ',usuarios_bec.apellido) AS responsable,informe.nom_doc, informe.f_cargado FROM informe 
                RIGHT JOIN usuarios_bec ON usuarios_bec.id_bec = informe.id_bec";
    $resultado=metodoGet($query);
    echo json_encode($resultado->fetchAll()); 
    header("HTTP/1.1 200 OK");
    exit();
}
///Estimar entrega reportes
if($_POST['METHOD']=='ENTR'){
    unset($_POST['METHOD']);
    $query="SELECT id_doc,nom_usu,nom_doc,f_cargado from informe";
    $resultado=metodoGet($query);
    echo json_encode($resultado->fetchAll()); 
    header("HTTP/1.1 200 OK");
    exit();
}
header("HTTP/1.1 400 Bad Request");
?>