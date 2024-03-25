<?php
//function conexion(){
$host = "localhost";
$user = "root";
$contrasena = "";
$database = "bqef_2";
$conn = mysqli_connect($host,$user,$contrasena,$database);
//return $conn;
//}
//if (conexion()) {
//	echo "conectado";
//}else{ echo "no conectado";
//}
class Conexion {
	
 public function getConexion(){
   $host = "localhost"; //127.0.0.1 0 localhost
   $db = "bqef_2"; //base de datos de mysql
   $user = "root"; // usuario de mysql
   $password = "";       //contraseña de mysql

//conexion a la base datos utilizando pdo
 $db = new PDO("mysql:host=$host;dbname=$db;", $user, $password);

  return $db;
}

}
