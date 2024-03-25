<?php

class Api{

public function getBecarios(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT * FROM usuarios_bec ORDER BY nombre ASC";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "nombre" => $fila['nombre'],
         "apellido" => $fila['apellido'],
         "email" => $fila['email'],
         "id_bec" => $fila['id_bec'],
         "celular" => $fila['celular'],
         "carrera" => $fila['carrera'],
         "institucion" => $fila['institucion'],
         "anio" => $fila['anio'],
         "ciudad" => $fila['ciudad'],
         "direccion" => $fila['direccion'],
         "nom_pad" => $fila['nom_pad'],
         "nom_mad" => $fila['nom_mad']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>
