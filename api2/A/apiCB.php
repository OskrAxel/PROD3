<?php

class Api{

public function getCiuBec(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT ciudad, count(*) AS region FROM usuarios_bec 
    GROUP BY ciudad
    HAVING COUNT(*)>0";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "ciudad" => $fila['ciudad'],
         "region" => $fila['region']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>
