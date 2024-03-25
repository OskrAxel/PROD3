<?php

class Api{

public function getBecariosE(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT * FROM usuarios_bec ORDER BY nombre ASC";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "id" => $fila['id'],
         "nombre" => $fila['nombre'],
         "apellido" => $fila['apellido'],
         "email" => $fila['email'],
         "id_bec" => $fila['id_bec'],
         "celular" => $fila['celular'],
         "nota_eva" => $fila['nota_eva'],
         "not_sist" => $fila['not_sist']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>
