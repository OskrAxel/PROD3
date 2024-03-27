<?php

class Api{

public function getLEven(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT id_l,detalle,fechaA,usr_mod from pru_lo ORDER BY id_l DESC LIMIT 10";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "id_l" => $fila['id_l'],
         "detalle" => $fila['detalle'],
         "fechaA" => $fila['fechaA'],
         "usr_mod" => $fila['usr_mod']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>