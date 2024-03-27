<?php

class Api{

public function getPersonal($iduser){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT * from usuarios_per where id_per='$iduser'";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "id" => $fila['id'],
         "nombre" => $fila['nombre'],
         "apellido" => $fila['apellido'],
         "id_per" => $fila['id_per'],
         "carrera" => $fila['carrera'],
         "celular" => $fila['celular'],
         "institucion" => $fila['institucion'],
         "anio_inicio" => $fila['anio_inicio']
    );
         }//fin del ciclo while 

   return $vector;
}


public function addImagen($fecha){
  
  $conexion = new Conexion();
  $db = $conexion->getConexion();
  $sql = "INSERT INTO fecha_ent (fecha, fech_lit) VALUES (:fecha,:fech_lit )";
  $consulta = $db->prepare($sql);
  $consulta->bindParam(':fecha', $fecha);
  $consulta->bindParam(':fech_lit', $fecha);
  $consulta->execute();

  return '{"msg":"fecha actualizada"}';
}

public function deleteImagen($id_doc){
  
  $conexion = new Conexion();
  $db = $conexion->getConexion();
  $sql = "DELETE FROM informe WHERE id_doc=:id_doc";
  $consulta = $db->prepare($sql);
  $consulta->bindParam(':id_doc', $id_doc); 
  $consulta->execute();

  return '{"msg":"imagen eliminada"}';
}




}

?>
