<?php

class Api{

public function getCInf(){

   $vector = array();
   $conexion = new Conexion();
   $db = $conexion->getConexion();
   $sql = "SELECT id_doc,nom_usu,nom_doc,f_cargado,count(id_doc) AS CInf from informe";
   $consulta = $db->prepare($sql);
   $consulta->execute();
   while($fila = $consulta->fetch()) {
       $vector[] = array(
         "id_doc" => $fila['id_doc'],
         "nom_usu" => $fila['nom_usu'],
         "nom_doc" => $fila['nom_doc'],
         "f_cargado" => $fila['f_cargado'],
         "CInf" => $fila['CInf']
    );
         }//fin del ciclo while 

   return $vector;
}
}

?>