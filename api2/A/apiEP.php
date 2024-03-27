<?php

class Api{

public function getFEnt(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT id_fech,fecha,fech_lit FROM fecha_ent ORDER BY id_fech DESC LIMIT 1";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "id_fech" => $fila['id_fech'],
         "fecha" => $fila['fecha'],
         "fech_lit" => $fila['fech_lit']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>