import React, { useState, useEffect } from "react";
import "../navbar.scss";
import Logo from "../img/base/111.png";
import axios from "axios";
import * as FaIcons from "react-icons/fa";
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavbarText,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  CardImg,
  Input,
  Label,
  Row,
  Card,
  CardBody,
  Alert,
} from "reactstrap";
import { Outlet, useNavigate } from "react-router-dom";
import SidebarBec from "./SidebarBec";
import Swal from "sweetalert2";

function NavbarBec(args) {
  const [modalContra, setModalContra] = useState(false);
  const abrirCerrarModalContra = () => {
    setModalContra(!modalContra);
  };

  const [modalFoto, setModalFoto] = useState(false);
  const abrirCerrarModalFoto = () => {
    setModalFoto(!modalFoto);
  };
  ////FECHA
  const [modalFecha, setModalFecha] = useState(false);
  const abrirCerrarModalFecha = () => {
    setModalFecha(!modalFecha);
  };
  const naviget = useNavigate();
  /////tempo
  const [timeRemaining, setTimeRemaining] = useState(
    parseInt(localStorage.getItem("timeRemaining")) || 120000
  ); // 2 minutos
  const [timer, setTimer] = useState(null); // Define timer y setTimer
  // Función para formatear el tiempo restante
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    return `${minutes} minutos y ${seconds} segundos`;
  };
  // Función para reiniciar el temporizador
  const restartTimer = () => {
    clearTimeout(timer);
    setTimer(null);
    localStorage.removeItem("timeRemaining");
    setTimeRemaining(120000); // Reset time remaining to 2 minutes
  };

  useEffect(() => {
    localStorage.setItem("timeRemaining", timeRemaining);
  }, [timeRemaining]);

  // Establecemos el temporizador al montar el componente
  useEffect(() => {
    if (!timer) {
      setTimer(
        setTimeout(() => {
          setTimeRemaining(0); // Set time remaining to 0
        }, timeRemaining) // Utilizar el valor almacenado
      );
    }
  }, [timeRemaining]);

  // Actualizamos el tiempo restante cada segundo
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeRemaining(timeRemaining - 1000);
      if (timeRemaining <= 0) {
        logoutSubmit(); // Llamar a la función handleLogout cuando el timer llegue a 0
      }
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timeRemaining]);

  // Limpiamos el temporizador al desmontar el componente
  useEffect(() => {
    return () => {
      clearTimeout(timer);
    };
  }, [timer]);

  // Agregamos un listener de eventos para reiniciar el temporizador al hacer clic o interactuar en la ventana
  useEffect(() => {
    const handleWindowEvent = () => {
      restartTimer(); // Reiniciar el cronómetro cuando el usuario interactúa con la ventana
    };
    window.addEventListener("click", handleWindowEvent);
    window.addEventListener("keydown", handleWindowEvent);
    return () => {
      window.removeEventListener("click", handleWindowEvent);
      window.removeEventListener("keydown", handleWindowEvent);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    console.log(data); // Reiniciamos el temporizador en cada cambio de entrada
    restartTimer();
  };
  // Constantes
  const API_URL = "https://bqef-bo.com/api/B";
  const API_URL_P = "https://bqef-bo.com/api/P";
  const API_URL_A = "https://bqef-bo.com/api/A";

  // Funciones de petición GET
  const peticionGet = async () => {
    try {
      const response = await axios.get(`${API_URL}/contrabec.php`, {
        params: {
          id: localStorage.getItem("iduser"),
        },
      });
      const { data } = response;
      setData(data);
    } catch (error) {
      console.error("Error al obtener datos del usuario:", error);
      mostrarMensajeError("Error al obtener datos del usuario");
    }
  };
  const peticionGetFecha = async () => {
    try {
      const response = await axios.get(`${API_URL_P}/fecIP.php`);
      const { data } = response;
      setFec(data);
    } catch (error) {
      console.error("Error al obtener fecha:", error);
    }
  };
  const getImagenes = async () => {
    try {
      const response = await axios.get(`${API_URL}/imgPB.php`, {
        params: {
          id: localStorage.getItem("iduser"),
        },
      });
      const { data } = response;
      setListaI(data);
    } catch (error) {
      console.error("Error al obtener imágenes:", error);
    }
  };
  const getComunicado = async () => {
    try {
      const response = await axios.get(`${API_URL_A}/comCA.php`);
      const { data } = response;
      setLista(data);
    } catch (error) {
      console.error("Error al obtener comunicados:", error);
    }
  };
  // Funciones de petición PUT
  const peticionPutContra = async () => {
    try {
      var f = new FormData();
      f.append("contrasena", data.contrasena);
      f.append("contrasena_lit", data.contrasena_lit);
      f.append("METHOD", "PUT");
      const response = await axios.post(`${API_URL}/contrabec.php`, f, {
        params: { idb: data.id },
      });
      setData(response);
      mostrarAlertaPA();
      abrirCerrarModalContra();
      peticionGet(); // Llama a la función peticionGet después de ejecutarse
      await peticionGet(); // Espera a que se resuelva la promesa de peticionGet
    } catch (error) {
      console.error("Error al actualizar contraseña:", error);
    }
  };

  const peticionPuti = async () => {
    try {
      var f = new FormData();
      f.append("archivo_foto", imagenP);
      f.append("METHOD", "PUT");
      const response = await axios.post(`${API_URL}/fotB.php`, f, {
        params: { id: data.id },
      });
      setData(response);
      abrirCerrarModalFoto();
      mostrarAlertaF();
      getImagenes();
    } catch (error) {
      console.error("Error al actualizar imagen de perfil:", error);
    }
  };

  // Otras funciones
  const logoutSubmit = () => {
    localStorage.setItem("login", "");
    localStorage.setItem("loginStatus", mostrarAlertaCie(), 5000);
    naviget("/");
  };
  ////LOGOUT
  const iduser = localStorage.getItem("iduser");
  const toggle = () => setIsOpen(!isOpen);
  ////CARGAR INFORMES
  async function addImagen(e) {
    if (nom.trim() === "" || !imagen) {
      if (nom.trim() === "") {
        setErrorNom("Debe ingresar un nombre de documento");
      }
      if (!imagen) {
        setErrorImagen("Debe seleccionar un archivo");
      }
      return;
    }
    e.preventDefault();
    let fd = new FormData();
    fd.append("archivo_per", imagen);
    fd.append("id_bec", data.id_bec);
    fd.append("nom_usu", data.nombre + " " + data.apellido);
    fd.append("nom_doc", nom);
    fd.append("usu_creacion", data.id_bec);
    const res = await axios.post("https://bqef-bo.com/api/B/archIB.php", fd);
    console.log(res.data);
    abrirCerrarModalInsertar();
    mostrarAlertaC();
  }
  const abrirCerrarModalInsertar = () => {
    setModalInsertar(!modalInsertar);
  };

  ////Descargar PDF
  const handleDescargarPdf = async () => {
    var link = document.createElement("a");
    link.setAttribute(
      "href",
      "data:application/pdf;base64," + selectedItem.archivo_com
    );
    link.setAttribute("download", selectedItem.nom_doc);
    link.click();
  };
  // Estado y efectos
  const [data, setData] = useState({});
  const [fec, setFec] = useState([]);
  const [listaI, setListaI] = useState([]);
  const [lista, setLista] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [imagenP, setImagenP] = useState(null);
  const [nom, setNom] = useState("");
  const [imagen, setImagen] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [modalInsertar, setModalInsertar] = useState(false);

  useEffect(() => {
    peticionGet();
    getImagenes();
    peticionGetFecha();
  }, []);

  useEffect(() => {
    getComunicado();
  }, []);
  ////ALERTAS
  const mostrarMensajeError = (mensaje) => {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: mensaje,
      timer: 5000, // cerrar automáticamente el mensaje de error después de 5 segundos
    });
  };
  const mostrarAlertaC = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Éxito!",
      text: "Documento Cargado.",
      timer: 5000,
      icon: "success",
    });
  };
  const mostrarAlertaF = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Éxito!",
      text: "Foto Actualizada",
      timer: 5000,
      icon: "success",
    });
  };
  const mostrarAlertaPA = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Éxito!",
      text: "Constraseña Actualizada",
      timer: 5000,
      icon: "success",
    });
  };
  const mostrarAlertaCie = () => {
    Swal.fire({
      showConfirmButton: false,
      text: "Cerrando sesión!",
      timer: 5000,
      icon: "warning",
    });
  };
  ////
  const handleSelectItem = (item) => {
    setSelectedItem(item);
  };
  ////Boton Cerrar
  const closeBtn = () => {
    setSelectedItem(null);
  };
  const cloBtn = (
    <Button className="close" onClick={closeBtn}>
      &times;
    </Button>
  );
  ////
  const [errorNom, setErrorNom] = useState(null);
  const [errorImagen, setErrorImagen] = useState(null);
  const validarNombreDocumento = (e) => {
    const valor = e.target.value;
    const regex = /^[a-zA-Z\s]+$/;
    if (!regex.test(valor)) {
      setErrorNom(
        "El nombre del documento solo puede contener letras y espacios"
      );
    } else {
      setErrorNom(null);
    }
    setNom(e.target.value);
  };
  // const handleImagenChange = (e) => {
  //   setImagen(e.target.files);
  //   setErrorImagen(null);
  // };
  const isEnabled = nom.trim() !== "" && imagen !== null;

  /////
  const [alertVisible, setAlertVisible] = useState(true);
  const onDismiss = () => setAlertVisible(false);
  const abrirCerrarModalProyec = () => {
    // Aquí va el código para abrir el modalProy
    setModalFecha(!modalFecha);
  };
  return (
    <div>
      <Navbar expand="md" {...args}>
        <SidebarBec />
        <NavbarBrand href="Becario" className="text-light">
          <img
            src={Logo}
            alt="logo"
            className="me-2"
            style={{
              height: 60,
              width: 120,
            }}
          />
        </NavbarBrand>
        <NavbarToggler onClick={toggle} />
        <Collapse isOpen={isOpen} navbar>
          <Nav className="ms-auto" navbar>
            <NavbarText className="text-light">
              <span>Tiempo restante: {formatTime(timeRemaining)}</span>
            </NavbarText>
            <>&nbsp;&nbsp;&nbsp;</>
            <NavItem>
              <Button
                style={{
                  marginTop: "5px",
                }}
                color="warning"
                onClick={() => abrirCerrarModalInsertar()}
              >
                <FaIcons.FaPlus /> ENVIAR INF
              </Button>
            </NavItem>
            <>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</>
            <NavItem>
              {listaI.map((item) => (
                <div key={item.id}>
                  <CardImg
                    className="rounded-circle"
                    alt="Card image cap"
                    src={" data:image/png;base64," + item.foto}
                    style={{
                      height: 50,
                      width: 50,
                      marginTop: "2px",
                      border: "5px solid rgba(10, 49, 67, 1)",
                    }}
                    width="100%"
                    onClick={() => abrirCerrarModalFoto()}
                  />
                </div>
              ))}
            </NavItem>
            <>&nbsp;&nbsp;&nbsp;</>
            {/* //REVISAR */}
            <NavbarText className="text-light">{iduser}</NavbarText>
            <>&nbsp;&nbsp;&nbsp;</>
            <UncontrolledDropdown nav direction="down">
              <DropdownToggle nav caret className="text-light">
                MENU
              </DropdownToggle>
              <DropdownMenu className="drop-menu">
                <DropdownItem href="./Pdfman1" target="_blank">
                  Instrucciones
                </DropdownItem>
                {lista.map((item) => (
                  <DropdownItem
                    key={item.id_com}
                    onClick={() => handleSelectItem(item)}
                  >
                    Postulacion
                  </DropdownItem>
                ))}
                <DropdownItem href="http://www.bqef.org/" target="_blank">
                  Sobre Nosotros...
                </DropdownItem>
                <DropdownItem divider />
                <DropdownItem onClick={() => abrirCerrarModalFoto()}>
                  Foto
                </DropdownItem>
                <DropdownItem onClick={() => abrirCerrarModalContra()}>
                  Cambiar Contraseña
                </DropdownItem>
                <DropdownItem divider />
                <DropdownItem onClick={logoutSubmit}>Salir</DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>
          </Nav>
        </Collapse>
      </Navbar>
      <Alert
        color="danger"
        isOpen={alertVisible}
        toggle={onDismiss}
        style={{
          maxWidth: "80vw", // utiliza unidad relativa vw para ancho
          position: "absolute",
          top: "50%",
          right: "0%",
          transform: "translate(-50%, -50%)",
          animation: "slideIn 1s forwards",
          zIndex: 1000, // Agregamos z-index para que el Alert esté al frente
        }}
      >
        <span
          style={{
            cursor: "pointer",
            display: "flex", // Agregamos display: flex para alinear elementos
            alignItems: "center", // Centramos verticalmente los elementos
          }}
          onClick={() => abrirCerrarModalProyec()}
        >
          <FaIcons.FaExclamationCircle />
          &nbsp; F. Entrega &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </span>
      </Alert>
      {/* MODAL INFORME */}
      <Modal isOpen={modalInsertar}>
        <ModalHeader className="header_mo">Cargar documento</ModalHeader>
        <ModalBody>
          <div className="form-group">
            <label>Nombre documento: </label>
            <br />
            <input
              type="text"
              className="form-control"
              name="nom_doc"
              onChange={(e) => validarNombreDocumento(e)}
            />
            {errorNom && <span style={{ color: "red" }}>{errorNom}</span>}
            <br />
            <label>Usuario: </label>
            <br />
            <input
              disabled
              type="text"
              className="form-control"
              name="nom_usu"
              value={data.nombre + " " + data.apellido}
            />
            <br />
            <label>ID Usuario: </label>
            <br />
            <input
              disabled
              type="text"
              className="form-control"
              name="id_bec"
              value={data.id_bec}
            />
            <br />
            <label>Informe personal: </label>
            <br />
            <input
              type="file"
              className="form-control"
              accept="archivo_per/*"
              onChange={(e) => setImagen(e.target.files[0])}
              multiple
            />
            <br />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button
            color="success"
            size="lg"
            onClick={(e) => addImagen(e)}
            disabled={!isEnabled}
          >
            Cargar
          </Button>
          <Button
            color="danger"
            size="lg"
            onClick={() => abrirCerrarModalInsertar()}
          >
            Cancelar
          </Button>
        </ModalFooter>
      </Modal>

      {/* MODAL CONTRASEÑA */}
      <Modal isOpen={modalContra}>
        <ModalHeader className="header_mo">Editar Contraseña</ModalHeader>
        <ModalBody>
          <div className="form-group">
            <label>Clave Actual: </label>
            <br />
            <input
              disabled
              type="text"
              className="form-control"
              name="contrasena_lit"
              onChange={handleChange}
              value={data.contrasena_lit}
            />
            <br />
            <label>Nueva Clave: </label>
            <br />
            <input
              type="text"
              className="form-control"
              name="contrasena"
              onChange={handleChange}
              value={data.contrasena}
            />
            <br />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color="success" size="lg" onClick={() => peticionPutContra()}>
            Modificar
          </Button>
          {"   "}
          <Button
            color="danger"
            size="lg"
            onClick={() => abrirCerrarModalContra()}
          >
            Cancelar
          </Button>
        </ModalFooter>
      </Modal>

      {/* MODAL FOTO */}
      <Modal isOpen={modalFoto}>
        <ModalHeader className="header_mo">Modificar Foto Perfil</ModalHeader>
        <ModalBody>
          <div className="form-group">
            <label>Foto Actual: </label>
            <br />
            {listaI.map((item) => (
              <div key={item.id}>
                <CardImg
                  className="rounded-circle"
                  alt="Card image cap"
                  src={" data:image/png;base64," + item.foto}
                  style={{
                    height: 200,
                    width: 200,
                    marginTop: "2px",
                    border: "5px solid rgba(10, 49, 67, 1)",
                    objectFit: "cover", // Ajusta la imagen al tamaño del contenedor
                    display: "block", // Comportamiento de bloque para centrar la imagen
                    marginLeft: "auto", // Centra la imagen horizontalmente
                    marginRight: "auto", // Centra la imagen horizontalmente
                  }}
                  width="100%"
                  onClick={() => abrirCerrarModalFoto()}
                />
              </div>
            ))}
            <br />
            <label>Nueva Foto: </label>
            <br />
            <Input
              type="file"
              className="form-control"
              accept="archivo_foto/*"
              onChange={(e) => setImagenP(e.target.files[0])}
              multiple
            />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button
            className="btn btn-success"
            size="lg"
            onClick={() => peticionPuti()}
          >
            Modificar
          </Button>
          <Button
            color="danger"
            size="lg"
            onClick={() => abrirCerrarModalFoto()}
          >
            Cancelar
          </Button>
        </ModalFooter>
      </Modal>
      {/* MODAL FECHA */}
      <Modal isOpen={modalFecha}>
        <ModalHeader className="header_mo">Entrega Informes</ModalHeader>
        <ModalBody>
          <div className="form-group">
            <Label>Fecha Establecida: </Label>
            {fec.map((item) => (
              <h2 className="text-center" key={item.id_fech}>
                "{item.fech_lit}"
              </h2>
            ))}
          </div>
        </ModalBody>
        <ModalFooter>
          <Button
            color="danger"
            size="lg"
            onClick={() => abrirCerrarModalFecha()}
          >
            Cerrar
          </Button>
        </ModalFooter>
      </Modal>

      {/* Modal VER */}
      <Modal isOpen={selectedItem !== null} size="xl">
        {selectedItem && (
          <>
            <ModalHeader className="header_m" close={cloBtn}>
              {selectedItem.nom_doc}
            </ModalHeader>
            <ModalBody>
              <Card>
                <CardBody className="p-0">
                  <Row className="justify-content-center">
                    <object
                      data={
                        "data:application/pdf;base64," +
                        selectedItem.archivo_com
                      }
                      type="application/pdf"
                      alt="archivo_per"
                      width="400"
                      height="600"
                    >
                      <p>
                        Tu navegador no puede mostrar este archivo PDF. Puedes
                        descargarlo
                        <a
                          href={
                            "data:application/pdf;base64," +
                            selectedItem.archivo_com
                          }
                          download
                        >
                          aquí
                        </a>
                        .
                      </p>
                    </object>
                  </Row>
                </CardBody>
              </Card>
            </ModalBody>
            <ModalFooter>
              <Button
                style={{ float: "right" }}
                color="success"
                size="lg"
                onClick={handleDescargarPdf}
              >
                <FaIcons.FaDownload />
                Download
              </Button>
            </ModalFooter>
          </>
        )}
      </Modal>
      <Outlet />
    </div>
  );
}

export default NavbarBec;
