<?php

class Api{

public function getPatro(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT * FROM patrocinador ORDER BY nombre ASC";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "nombre" => $fila['nombre'],
         "id_pat" => $fila['id_pat'],
         "pais" => $fila['pais'],
         "email" => $fila['email'],
         "direccion" => $fila['direccion'],
         "celular" => $fila['celular'],
         "institucion" => $fila['institucion']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>
