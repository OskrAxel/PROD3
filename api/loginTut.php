<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli("localhost","root","","bqef_2");

if(mysqli_connect_error()){
        echo mysqli_connect_error();
        exit();
    }
    else{
        $eData = file_get_contents("php://input");
        $dData = json_decode($eData, true);
 
        $iduser = $dData['iduser'];
        $pass = $dData['pass'];
        $password = md5($pass);
        $type = $dData['type'];
        $result = "";
 
        if($iduser != "" and $pass != ""){
            if($type == "Tut"){
                $sql = "SELECT * FROM usuarios_per WHERE id_per='$iduser' AND contrasena='$password';";
                $res = mysqli_query($conn, $sql);
 
                if(mysqli_num_rows($res) != 0){
                    $row = mysqli_fetch_array($res);
                    $result = "Inicio sesión con éxito!";
                    $response[] = array("result" => $result, "type" => "tutor", "id_per" => $row['id_per']);
                }
                else{
                    $result = "Usuario no válido!";
                }
            }
            else{
                $result = "Tipo de usuario no válido!";
            }
        }
        else{
            $result = "";
        }
 
        $conn -> close();
        echo json_encode($response);
    }
?>