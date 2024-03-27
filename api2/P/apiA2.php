<?php

class Api{

public function getBec(){
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT id, anio, COUNT(*) AS Incritos FROM usuarios_bec GROUP BY anio HAVING COUNT(*)>0";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   return $consulta->fetchAll();
}
}
?>
