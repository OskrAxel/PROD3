<?php

class Api{

public function getCPer(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT id,count(id) AS CPer from usuarios_per";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "id" => $fila['id'],
         "CPer" => $fila['CPer']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>