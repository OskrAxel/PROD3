import React, { useState, useEffect } from "react";
import {
  Input,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  FormGroup,
  Label,
  Form,
  Button,
  Container,
  Row,
  Col,
  Table,
  Alert,
  Spinner,
} from "reactstrap";
import * as FaIcons from "react-icons/fa";
import jsPDF from "jspdf";
import logos from "../../components/img/base/111.png";
import logos2 from "../../Pages/Admin/documentos/convocatoria/logo.jpeg";
import DefaultProfileImage from "../../components/img/base/Default.png"; // <-- Importa la imagen
import axios from "axios";
import "../Bec/bec.scss";
import Swal from "sweetalert2";

function ListUserPost() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dataP, setDataP] = useState([]);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState({
    id: "",
    nombre_post: "",
    apellido_post: "",
    exp_bec_post: "",
    fec_bec_post: "",
    servmil_post: "",
    email_post: "",
    ci_bec_post: "",
    nacion_post: "",
    dir_post: "",
  });
  // Definir un objeto de validación con patrones de expresiones regulares y estados de validación iniciales
  const validation = {
    nombre: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    id_per: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    apellido: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    email: {
      regex:
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      isValid: false,
    },
    celular: { regex: /^\d{8,8}$/, isValid: true },
    contrasena_lit: {
      regex:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&%"*#¡¿])[A-Za-z\d@$!%?&%"*#¡¿]{8,}$/,
      isValid: true,
    },
  };

  const [isValid, setIsValid] = useState({
    nombre: true,
    apellido: true,
    id_per: true,
    email: false,
    celular: true,
    contrasena_lit: true,
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsuarioSeleccionado((prevState) => ({ ...prevState, [name]: value }));

    const isValidValue = validation[name].regex.test(value);
    setIsValid((prevState) => ({ ...prevState, [name]: isValidValue }));
  };
  ///Modales
  const abrirCerrarModalEditar = () => {
    setModalEditar(!modalEditar);
  };

  const abrirCerrarModalVerPerfil = () => {
    setModalOpen(!modalOpen);
  };

  const abrirCerrarModalEliminar = () => {
    setModalEliminar(!modalEliminar);
  };
  ////Datos usuario Administrador
  const [dataAdm, setDataAdm] = useState({});
  const peticionGetAdm = async () => {
    await axios
      .get(`https://bqef-bo.com/api/A/contraadm.php`, {
        params: {
          id: sessionStorage.getItem("iduser"),
        },
      })
      .then((response) => {
        //console.log(response.data);;
        setDataAdm(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  /////Listado postulantes
  const baseUrl = "https://bqef-bo.com/api/A/cruPost.php";
  const UrlUpd = "https://bqef-bo.com/api/A/cruUP.php";
  async function peticionGet() {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(baseUrl);
      // console.log("Datos recibidos:", res.data);
      setDataP(res.data);
      setTablaUsuarios(res.data);
    } catch (error) {
      console.error(error);
      setError("Error al cargar los datos");
    } finally {
      setLoading(false);
    }
  }
  /////Modificar Usuario administrativo
  const peticionPut = async () => {
    var f = new FormData();
    f.append("nombre", usuarioSeleccionado.nombre);
    f.append("apellido", usuarioSeleccionado.apellido);
    f.append("email", usuarioSeleccionado.email);
    f.append("contrasena_lit", usuarioSeleccionado.contrasena_lit);
    f.append("celular", usuarioSeleccionado.celular);
    f.append("usu_modificacion", dataAdm.id_adm);
    f.append("METHOD", "PUT");
    await axios
      .post(UrlUpd, f, { params: { id_per: usuarioSeleccionado.id_per } })
      .then((response) => {
        var dataNueva = dataP;
        dataNueva.map((Usuario) => {
          if (Usuario.id_per === usuarioSeleccionado.id_per) {
            Usuario.nombre = usuarioSeleccionado.nombre;
            Usuario.apellido = usuarioSeleccionado.apellido;
            Usuario.email = usuarioSeleccionado.email;
            Usuario.contrasena_lit = usuarioSeleccionado.contrasena_lit;
            Usuario.celular = usuarioSeleccionado.celular;
          }
        });
        setDataP(dataNueva);
        //console.log(response.data);;
        peticionGet();
        abrirCerrarModalEditar();
        mostrarAlertaU();
      })
      .catch((error) => {
        console.log(error);
      });
  };
  /////Eliminar Usuario becario
  async function peticionDelete(id_per) {
    const res = await axios.delete(`${baseUrl}?id_per=${id_per}`);
    abrirCerrarModalEliminar();
    peticionGet();
    mostrarAlertaD();
    console.log(res.data);
  }

  const seleccionarUsuario = (Usuario, caso) => {
    setUsuarioSeleccionado(Usuario);

    switch (caso) {
      case "Editar":
        abrirCerrarModalEditar();
        break;
      case "Eliminar":
        abrirCerrarModalEliminar();
        break;
      case "Perfil":
        abrirCerrarModalVerPerfil();
        break;
      default:
        // Opcional: maneja un caso por defecto si 'caso' no coincide con ninguno
        console.warn("Caso no reconocido:", caso);
        break;
    }
  };

  useEffect(() => {
    peticionGet();
    peticionGetAdm();
  }, []);
  ////BARRA BUSQUEDA
  const [busqueda, setBusqueda] = useState("");
  const [tablaUsuarios, setTablaUsuarios] = useState([]);

  const handleChangeB = (e) => {
    setBusqueda(e.target.value);
    filtrar(e.target.value);
  };

  const filtrar = (terminoBusqueda) => {
    const lowerCaseTerm = terminoBusqueda.toLowerCase();
    const resultadosBusqueda = tablaUsuarios.filter((elemento) => {
      const {
        nombre_post,
        apellido_post,
        exp_bec_post,
        fec_bec_post,
        servmil_post,
        email_post,
        ci_bec_post,
        nacion_post,
      } = elemento;
      return (
        nombre_post.toLowerCase().includes(lowerCaseTerm) ||
        apellido_post.toLowerCase().includes(lowerCaseTerm) ||
        nacion_post.toLowerCase().includes(lowerCaseTerm) ||
        exp_bec_post.toString().toLowerCase().includes(lowerCaseTerm) ||
        fec_bec_post.toString().toLowerCase().includes(lowerCaseTerm) ||
        servmil_post.toString().toLowerCase().includes(lowerCaseTerm) ||
        ci_bec_post.toString().toLowerCase().includes(lowerCaseTerm) ||
        nacion_post.toString().toLowerCase().includes(lowerCaseTerm) ||
        email_post.toString().toLowerCase().includes(lowerCaseTerm)
      );
    });
    setDataP(resultadosBusqueda);
  };
  ////ALERTAS
  const mostrarAlertaU = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Éxito!",
      text: "Usuario Modificado.",
      timer: 5000,
      icon: "info",
    });
  };
  const mostrarAlertaD = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Eliminado!",
      text: "Usuario Eliminado.",
      timer: 5000,
      icon: "success",
    });
  };
  //////Filtrar columnas
  const [sortField, setSortField] = useState(null);
  const [order, setOrder] = useState("asc");

  const handleSortingChange = (accessor) => {
    const sortOrder =
      accessor === sortField && order === "asc" ? "desc" : "asc";
    setSortField(accessor);
    setOrder(sortOrder);
  };

  const sortedData = dataP.sort((a, b) => {
    if (a[sortField] < b[sortField]) {
      return order === "asc" ? -1 : 1;
    }
    if (a[sortField] > b[sortField]) {
      return order === "asc" ? 1 : -1;
    }
    return 0;
  });

  // Función para obtener datos del usuario por ID
  const fetchUserData = async (id) => {
    try {
      const response = await fetch(`${baseUrl}/usuarios/${id}`);
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      const data = await response.json();
      return data; // si la API devuelve un solo objeto
    } catch (error) {
      console.error("Error al obtener los datos del usuario:", error);
      return null;
    }
  };
  ///GENERAR PDF INFORME
  const generatePDF = () => {
    // Crear un nuevo documento PDF en orientación horizontal (landscape)
    const doc = new jsPDF("landscape");

    // Agregar logo al documento PDF
    doc.addImage(logos, "PNG", 10, 10, 20, 10);

    // Establecer la fuente en negrita
    doc.setFont("helvetica", "bold");

    // Agregar título "FONDO DE EDUCACIÓN" al documento PDF
    doc.setFontSize(12);
    const title = "FONDO DE EDUCACION DE CUAQUEROS BOLIVIANOS";
    const titleWidth = doc.getTextWidth(title);
    const x = (doc.internal.pageSize.width - titleWidth) / 2; // Calcular posición X para centrar
    const y = 20; // Posición Y del título

    // Escribir el título
    doc.text(title, x, y);

    // Dibujar la línea subrayando el título
    doc.line(x, y + 1, x + titleWidth, y + 1); // Dibuja la línea

    // Restablecer la fuente a normal
    doc.setFont("helvetica", "normal");

    // Agregar subtítulo "Reporte" al documento PDF
    const subtitle = "Reporte Listado Postulantes";
    const subtitleWidth = doc.getTextWidth(subtitle);
    const subtitleX = (doc.internal.pageSize.width - subtitleWidth) / 2; // Calcular posición X para centrar
    doc.text(subtitle, subtitleX, 30);

    // Agregar fecha al documento PDF
    const fecha = new Date();
    const dia = fecha.getDate();
    const mes = fecha.getMonth() + 1;
    const año = fecha.getFullYear();
    doc.setFontSize(9);
    doc.text(`Fecha: ${dia}/${mes}/${año}`, 10, 25);

    // Establecer la fuente en negrita
    doc.setFont("helvetica", "bold");

    // Definir el texto "Usuario: "
    const usuarioText = "Usuario: Personal Administrativo";

    // Calcular el ancho del texto
    const usuarioWidth = doc.getTextWidth(usuarioText);

    // Calcular la posición X para alinearlo a la derecha
    const usuarioX = doc.internal.pageSize.width - usuarioWidth - 10; // 10 mm de margen desde el borde derecho

    // Escribir el texto "Usuario:" en la posición calculada
    doc.text(usuarioText, usuarioX, 35);

    // Definir los datos de la tabla
    const userData = dataP
      .map((iteb) => ({
        nom_post: `${iteb.nombre_post} ${iteb.apellido_post}`,
        nacion_post: iteb.nacion_post,
        exp_bec_post: iteb.exp_bec_post,
        fec_bec_post: iteb.fec_bec_post,
        servmil_post: iteb.servmil_post,
        email_post: iteb.email_post,
        ci_bec_post: iteb.ci_bec_post,
        dir_post: iteb.dir_post,
      }))
      .sort((a, b) => a.nom_post.localeCompare(b.nom_post)) // Ordenar por nombre en orden alfabético ascendente
      .map((iteb, nb) => ({
        it: nb + 1, // Asignar el índice de forma ascendente después de ordenar
        ...iteb, // Desestructurar el resto de las propiedades
      }));

    // Definir las columnas de la tabla
    const columns = [
      { header: "N°", dataKey: "it" },
      { header: "Nombre(s) y Apellido(s)", dataKey: "nom_post" },
      { header: "Nacionalidad", dataKey: "nacion_post" },
      { header: "Expedición", dataKey: "exp_bec_post" },
      { header: "Fecha Postulación", dataKey: "fec_bec_post" },
      { header: "Año Serv. Militar", dataKey: "servmil_post" },
      { header: "Email", dataKey: "email_post" },
      { header: "CI Identidad", dataKey: "ci_bec_post" },
      { header: "Dirección", dataKey: "dir_post" },
    ];

    // Restablecer la fuente a normal
    doc.setFont("helvetica", "normal");

    // Agregar la tabla al documento PDF
    doc.autoTable(columns, userData, {
      startY: 40,
      margin: { top: 20, bottom: 20 },
      bodyStyles: { fontSize: 8 },
      headStyles: { fontSize: 9, fillColor: [10, 49, 67] },
    });

    // Agregar número de página al documento PDF
    let totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(9);
      doc.text(
        `Página ${i} de ${totalPages}`,
        10,
        doc.internal.pageSize.height - 10
      );
    }

    // Convertir el documento PDF a blob
    const pdfBlob = doc.output("blob");

    // Abrir el PDF en una nueva ventana
    const url = URL.createObjectURL(pdfBlob);
    window.open(url, "_blank");
  };
  ///GENERAR PDF INFORME
  // Función para generar el PDF usando los datos del usuario
  const generatePDFPerfil = (userData) => {
    // console.log("Datos del usuario para PDF:", userData);
    const doc = new jsPDF("portrait");

    // Agregar logos y cabeceras (igual que antes)
    doc.addImage(logos2, "JPEG", 10, 10, 35, 35);
    const pageWidth = doc.internal.pageSize.getWidth();

    // Función para centrar textos
    const centerText = (text, y) => {
      const textWidth = doc.getTextWidth(text);
      const x = (pageWidth - textWidth) / 2;
      doc.text(text, x, y);
    };

    // Títulos y líneas
    doc.setFontSize(12);
    centerText("Fundación Cuáquera para la Educación en Bolivia", 20);
    const title1Width = doc.getTextWidth(
      "Fundación Cuáquera para la Educación en Bolivia"
    );
    const xTitle1 = (pageWidth - title1Width) / 2;
    doc.line(xTitle1, 21, xTitle1 + title1Width, 21);

    centerText("Programa de Becas 2013", 25);
    const title2Width = doc.getTextWidth("Programa de Becas 2013");
    const xTitle2 = (pageWidth - title2Width) / 2;
    doc.line(xTitle2, 26, xTitle2 + title2Width, 26);

    centerText("Formulario de solicitud de beca", 35);

    // Establecer tamaño de fuente a 10
    doc.setFontSize(10);
    // Establecer la fuente en negrita
    doc.setFont("helvetica", "bold");
    // Agregar subtítulo "Reporte" al documento PDF
    const subtitle = " 1.- DATOS PERSONALES";
    doc.text(subtitle, 10, 50);

    // Fecha
    const fecha = new Date();
    const dia = fecha.getDate();
    const mes = fecha.getMonth() + 1;
    const año = fecha.getFullYear();
    doc.setFontSize(9);
    doc.text(`Fecha: ${dia}/${mes}/${año}`, 10, 10);

    // Datos del usuario
    const {
      nombre_post,
      apellido_post,
      nacion_post,
      exp_bec_post,
      fec_bec_post,
      servmil_post,
      email_post,
      ci_bec_post,
      dir_post,
    } = userData;

    // Datos en formato de tabla
    const tableColumns = [
      { header: "Descripción", dataKey: "campo" },
      { header: "Dato", dataKey: "valor" },
      { header: "Descripción", dataKey: "info3" },
      { header: "Dato", dataKey: "info4" },
    ];

    const tableData = [
      {
        campo: "Nombre:",
        valor: `${nombre_post} ${apellido_post}`,
        info3: "Año Servicio Militar:",
        info4: servmil_post,
      },
      {
        campo: "Nacionalidad:",
        valor: nacion_post,
        info3: "Email:",
        info4: email_post,
      },
      {
        campo: "Expedición:",
        valor: exp_bec_post,
        info3: "CI:",
        info4: ci_bec_post,
      },
      {
        campo: "Fecha Postulación:",
        valor: fec_bec_post,
        info3: "Dirección:",
        info4: dir_post,
      },
    ];

    // Añadir la tabla a PDF usando autoTable
    // Ajusta y posiciona la tabla según sea necesario
    doc.autoTable({
      startY: 52,
      head: [tableColumns.map((col) => col.header)],
      body: tableData.map((row) => [
        row.campo,
        row.valor,
        row.info3,
        row.info4,
      ]),
      styles: { fontSize: 10 },
      headStyles: { fillColor: [10, 49, 67] },
      margin: { left: 10, right: 10 },
      // theme: "grid",
    });

    // Número de página
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(9);
      doc.text(
        `Página ${i} de ${totalPages}`,
        10,
        doc.internal.pageSize.height - 10
      );
    }

    // Mostrar en nueva ventana
    const pdfBlob = doc.output("blob");
    const url = URL.createObjectURL(pdfBlob);
    window.open(url, "_blank");
  };
  const handleVerClick = async (id) => {
    try {
      const userData = await fetchUserData(id);
      if (userData && userData.length > 0) {
        generatePDFPerfil(userData[0]);
      } else {
        alert("No se pudo obtener los datos del usuario");
      }
    } catch (error) {
      console.error("Error al obtener datos del usuario:", error);
      alert("Ocurrió un error al obtener los datos del usuario");
    }
  };
  // Determina la fuente de la imagen
  const imageUrl = usuarioSeleccionado.foto
    ? `data:image/png;base64,${usuarioSeleccionado.foto}` // Si hay datos en usuarioSeleccionado.foto, úsalos como Base64
    : DefaultProfileImage; // Si no, usa la imagen por defecto importada
  ////Carga
  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner color="primary" />
        Cargando...
      </div>
    );
  }

  if (error) {
    return <Alert color="danger">{error}</Alert>;
  }
  return (
    <div id="main_content">
      <div className="tra">
        <div className="tra title-form">
          <h2 className>Listado Postulantes</h2>
        </div>
        <div className="frm">
          <Button color="primary" size="lg" onClick={generatePDF}>
            <FaIcons.FaFileDownload /> Reporte
          </Button>
        </div>
        <div className="frm containerInput">
          <Input
            className="form-control inputBuscar"
            size="lg"
            value={busqueda}
            placeholder="Búsqueda por Nombre, Apellido o Email"
            onChange={handleChangeB}
          />
          <Button className="btn btn-success" size="lg">
            <FaIcons.FaSearch /> Buscar
          </Button>
        </div>
        <Table className="frm" responsive="sm" id="tabl">
          <thead id="stahead">
            <tr className="text-center">
              <th>N°</th>
              <th>
                <span onClick={() => handleSortingChange("nombre_post")}>
                  Nombres
                  {sortField === "nombre_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "nombre_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("apellido_post")}>
                  Apellidos
                  {sortField === "apellido_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "apellido_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("nacion_post")}>
                  Nacionalidad
                  {sortField === "nacion_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "nacion_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("exp_bec_post")}>
                  Expedición
                  {sortField === "exp_bec_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "exp_bec_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("fec_bec_post")}>
                  F. Postulación
                  {sortField === "fec_bec_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "fec_bec_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("servmil_post")}>
                  Serv. Militar
                  {sortField === "servmil_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "servmil_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("email_post")}>
                  Email
                  {sortField === "email_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "email_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("ci_bec_post")}>
                  CI Identidad
                  {sortField === "ci_bec_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "ci_bec_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((Usuario, index) => (
              <tr className="text-center" key={Usuario.id}>
                <td>{index + 1}</td>
                <td>{Usuario.nombre_post}</td>
                <td>{Usuario.apellido_post}</td>
                <td>{Usuario.nacion_post}</td>
                <td>{Usuario.exp_bec_post}</td>
                <td>{Usuario.fec_bec_post}</td>
                <td>{Usuario.servmil_post}</td>
                <td>{Usuario.email_post}</td>
                <td>{Usuario.ci_bec_post}</td>
                <td>
                  <Button
                    color="primary"
                    onClick={() => seleccionarUsuario(Usuario, "Perfil")}
                  >
                    Ver Perfil
                  </Button>{" "}
                  {"  "}
                  <Button
                    color="warning"
                    onClick={() => seleccionarUsuario(Usuario, "Editar")}
                  >
                    Editar
                  </Button>{" "}
                  {"  "}
                  <Button
                    color="danger"
                    onClick={() => seleccionarUsuario(Usuario, "Eliminar")}
                  >
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        {/* El Modal REPORTE */}
        <Modal isOpen={modalOpen} size="lg">
          {" "}
          {/* size="lg" para un modal más grande */}
          <ModalHeader className="header_mo">Perfil de Usuario</ModalHeader>
          <ModalBody>
            <Container>
              <Row className="align-items-center">
                {" "}
                {/* Centrar verticalmente */}
                <Col md="4" className="text-center">
                  {/* Foto de Perfil - Usa usuarioSeleccionado.foto */}
                  <img
                    src={imageUrl} // Usa la fuente determinada
                    alt="Foto de Perfil"
                    className="rounded-circle"
                    style={{
                      width: "150px",
                      height: "150px",
                      objectFit: "cover",
                    }} // Estilo para tamaño y ajuste
                  />
                </Col>
                <Col md="8">
                  {/* Datos Principales */}
                  <h5>
                    <strong>Nombre Completo:</strong>{" "}
                    {usuarioSeleccionado.nombre_post}{" "}
                    {usuarioSeleccionado.apellido_post}
                    <br />
                    <strong>CI Identidad:</strong>{" "}
                    {usuarioSeleccionado.nacion_post}
                    <br />
                    <strong>CI Identidad:</strong>{" "}
                    {usuarioSeleccionado.ci_bec_post}
                    <br />
                    <strong>Expedido en:</strong>{" "}
                    {usuarioSeleccionado.exp_bec_post}
                    <br />
                    <strong>Fecha de Postulación:</strong>{" "}
                    {usuarioSeleccionado.fec_bec_post}
                    <br />
                    <strong>Año Servicio:</strong>{" "}
                    {usuarioSeleccionado.servmil_post}
                    <br />
                    <strong>Email:</strong> {usuarioSeleccionado.email_post}
                  </h5>
                </Col>
              </Row>
            </Container>
          </ModalBody>
          <ModalFooter>
            <Button
              color="success"
              size="lg"
              onClick={() => handleVerClick(usuarioSeleccionado.id)}
            >
              Ver
            </Button>
            <Button
              color="danger"
              size="lg"
              onClick={() => abrirCerrarModalVerPerfil()}
            >
              Cerrar
            </Button>
          </ModalFooter>
        </Modal>
        {/* Modal Editar */}
        <Modal isOpen={modalEditar}>
          <ModalHeader className="header_mo">Editar Usuario</ModalHeader>
          <ModalBody>
            <Form>
              <FormGroup>
                <Label>Nombres: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="nombre"
                  onChange={handleChange}
                  value={usuarioSeleccionado && usuarioSeleccionado.nombre}
                />
                {!isValid.nombre && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
              <FormGroup>
                <Label>Apellidos: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="apellido"
                  onChange={handleChange}
                  value={usuarioSeleccionado && usuarioSeleccionado.apellido}
                />
                {!isValid.apellido && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
              <FormGroup>
                <Label>Correo: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="email"
                  onChange={handleChange}
                  value={usuarioSeleccionado && usuarioSeleccionado.email}
                />
                {!isValid.email && (
                  <span style={{ color: "red" }}>Correo no válido</span>
                )}
              </FormGroup>
              <FormGroup>
                <Label>Clave: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="contrasena_lit"
                  onChange={handleChange}
                  value={
                    usuarioSeleccionado && usuarioSeleccionado.contrasena_lit
                  }
                />
                {!isValid.contrasena_lit && (
                  <span style={{ color: "red" }}>
                    La contraseña debe tener al menos 8 caracteres, incluyendo
                    mayúsculas, minúsculas, números y caracteres especiales
                  </span>
                )}
              </FormGroup>
              <FormGroup>
                <Label>Celular: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="celular"
                  onChange={handleChange}
                  value={usuarioSeleccionado && usuarioSeleccionado.celular}
                />
                {!isValid.celular && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Form>
          </ModalBody>
          <ModalFooter>
            <Button
              color="success"
              size="lg"
              onClick={() => peticionPut()}
              disabled={
                !isValid.nombre ||
                !isValid.apellido ||
                !isValid.email ||
                !isValid.celular ||
                !isValid.contrasena_lit
              }
            >
              Modificar
            </Button>
            <Button
              color="danger"
              size="lg"
              onClick={() => abrirCerrarModalEditar()}
            >
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>
        <Modal isOpen={modalEliminar}>
          <ModalHeader className="header_mo">
            Eliminar Personal Administrativo
          </ModalHeader>
          <ModalBody>
            ¿Estás seguro que deseas eliminar el Usuario{" "}
            {usuarioSeleccionado && usuarioSeleccionado.nombre}?
          </ModalBody>
          <ModalFooter>
            <Button
              color="success"
              size="lg"
              onClick={() => peticionDelete(usuarioSeleccionado.id_per)}
            >
              Sí
            </Button>
            <Button
              color="danger"
              size="lg"
              onClick={() => abrirCerrarModalEliminar()}
            >
              No
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
}

export default ListUserPost;
