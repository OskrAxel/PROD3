<?php

class Api{

public function getAnioBec(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT id,anio, count(*) AS Incritos FROM usuarios_bec 
    GROUP BY anio
    HAVING COUNT(*)>0";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "id" => $fila['id'],
         "anio" => $fila['anio'],
         "Incritos" => $fila['Incritos']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>
