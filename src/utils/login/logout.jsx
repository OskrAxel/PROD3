import React from "react";
import { useHistory } from "react-router-dom";

function Logout() {
  const history = useHistory();

  const handleLogout = async () => {
    // Enviar una solicitud al servidor para cerrar sesión
    const response = await fetch("http://localhost/api/prue/logout.php", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });

    if (response.ok) {
      // Eliminar las cookies de sesión del navegador
      document.cookie.split(";").forEach((cookie) => {
        if (cookie.startsWith("session_token")) {
          document.cookie = `${
            cookie.split("=")[0]
          }=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        }
      });

      // Redirigir al usuario a la página de inicio de sesión
      history.push("/login");
    } else {
      // Mostrar un mensaje de error al usuario
      alert("Error al cerrar sesión");
    }
  };

  return <button onClick={handleLogout}>Cerrar sesión</button>;
}

export default Logout;
