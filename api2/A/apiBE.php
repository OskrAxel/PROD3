<?php

class Api{

public function getCBec(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT id,nombre,count(id) AS CBec from usuarios_bec";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "id" => $fila['id'],
         "nombre" => $fila['nombre'],
         "CBec" => $fila['CBec']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>