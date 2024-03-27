<?php

class Api{

public function getFEntI(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT informe.nom_doc, informe.f_cargado, usuarios_bec.id_bec FROM informe 
                RIGHT JOIN usuarios_bec ON usuarios_bec.id_bec = informe.id_bec";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "nom_doc" => $fila['nom_doc'],
         "f_cargado" => $fila['f_cargado'],
         "id_bec" => $fila['id_bec']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>