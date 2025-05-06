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
  Card,
  CardBody,
  CardTitle,
  CardText,
  Table,
} from "reactstrap";
import * as FaIcons from "react-icons/fa";
import axios from "axios";
import "../Bec/bec.scss";
import jsPDF from "jspdf";
import logos from "../../components/img/base/111.png";
import DefaultProfileImage from "../../components/img/base/Default.png"; // <-- Importa la imagen
import Swal from "sweetalert2";

function ListUser() {
  const [modalInsertar, setModalInsertar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState({
    id: "",
    id_bec: "",
    nombre: "",
    apellido: "",
    email: "",
    contrasena_lit: "",
    celular: "",
    carrera: "",
    institucion: "",
    ciudad: "",
    direccion: "",
    nom_pad: "",
    nom_mad: "",
    anio: "",
    dias_a1: "",
    dias_b1: "",
    dias_c1: "",
    dias_d1: "",
    dias_e1: "",
    dias_f1: "",
    dias_g1: "",
    hor_a1: "",
    hor_a2: "",
    hor_a3: "",
    hor_b1: "",
    hor_b2: "",
    hor_b3: "",
    hor_c1: "",
    hor_c2: "",
    hor_c3: "",
    hor_d1: "",
    hor_d2: "",
    hor_d3: "",
    hor_e1: "",
    hor_e2: "",
    hor_e3: "",
    hor_f1: "",
    hor_f2: "",
    hor_f3: "",
    hor_g1: "",
    hor_g2: "",
    hor_g3: "",
    mat_a1: "",
    mat_b1: "",
    mat_c1: "",
    mat_d1: "",
    mat_e1: "",
    mat_f1: "",
    mat_g1: "",
    horario_anio: "",
    horario_semestre: "",

    // Agrega el campo para la foto de perfil
    foto: "", // O null, dependiendo de tu lógica inicial
  });
  // Definir un objeto de validación con patrones de expresiones regulares y estados de validación iniciales
  const validation = {
    nombre: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    apellido: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    id_bec: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    email: {
      regex:
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      isValid: false,
    },
    contrasena_lit: {
      regex:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&%"*#¡¿])[A-Za-z\d@$!%?&%"*#¡¿]{8,}$/,
      isValid: true,
    },
    celular: { regex: /^\d{8,8}$/, isValid: true },
  };

  const [isValid, setIsValid] = useState({
    nombre: true,
    apellido: true,
    id_bec: true,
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

  const abrirCerrarModalInsertar = () => {
    setModalInsertar(!modalInsertar);
  };

  const abrirCerrarModalEditar = () => {
    setModalEditar(!modalEditar);
  };
  ////modal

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
        // console.log(response.data);
        setDataAdm(response.data);
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Ha ocurrido un error al cargar los datos.",
          footer: `Código de error: ${error.response.status}`,
        });
      });
  };
  /////Listado usuarios becarios
  const baseUrl = "https://bqef-bo.com/api/A/cruB.php";
  const UrlUpd = "https://bqef-bo.com/api/A/cruUB.php";
  const [data, setData] = useState([]);
  async function peticionGet() {
    try {
      const res = await axios.get(baseUrl);
      setData(res.data);
      console.log(res.data);
      setTablaUsuarios(res.data);
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ha ocurrido un error al cargar los datos.",
        footer: `Código de error: ${error.response.status}`,
      });
    }
  }
  /////Crear Usuario becario
  async function peticionPost(e) {
    e.preventDefault();
    let fd = new FormData();
    fd.append("nombre", usuarioSeleccionado.nombre);
    fd.append("apellido", usuarioSeleccionado.apellido);
    fd.append("id_bec", usuarioSeleccionado.id_bec);
    fd.append("email", usuarioSeleccionado.email);
    fd.append("contrasena_lit", usuarioSeleccionado.contrasena_lit);
    fd.append("celular", usuarioSeleccionado.celular);
    fd.append("usu_creacion", dataAdm.id_adm);
    try {
      const res = await axios.post(baseUrl, fd);
      console.log(res.data);
      mostrarAlertaN();
      peticionGet();
      abrirCerrarModalInsertar();
    } catch (error) {
      console.log(error.response.data);
      mostrarAlertaError();
    }
  }
  /////Modificar Usuario becario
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
      .post(UrlUpd, f, { params: { id_bec: usuarioSeleccionado.id_bec } })
      .then((response) => {
        var dataNueva = data;
        dataNueva.map((Usuario) => {
          if (Usuario.id_bec === usuarioSeleccionado.id_bec) {
            Usuario.nombre = usuarioSeleccionado.nombre;
            Usuario.apellido = usuarioSeleccionado.apellido;
            Usuario.email = usuarioSeleccionado.email;
            Usuario.contrasena_lit = usuarioSeleccionado.contrasena_lit;
            Usuario.celular = usuarioSeleccionado.celular;
          }
        });
        setData(dataNueva);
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
  async function peticionDelete(id_bec) {
    const res = await axios.delete(`${baseUrl}?id_bec=${id_bec}`);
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
    // Convert the search term to lowercase for case-insensitive comparison
    const searchTermLower = terminoBusqueda.toLowerCase();

    // Use the filter() method to filter the tableUsers array based on the search term
    const resultadosBusqueda = tablaUsuarios.filter(
      (elemento) =>
        elemento.nombre.toLowerCase().includes(searchTermLower) ||
        elemento.apellido.toLowerCase().includes(searchTermLower) ||
        elemento.id_bec.toString().toLowerCase().includes(searchTermLower) ||
        elemento.celular.toString().toLowerCase().includes(searchTermLower) ||
        elemento.email.toLowerCase().includes(searchTermLower)
    );

    // Set the data to the filtered array
    setData(resultadosBusqueda);
  };
  ////ALERTAS
  const mostrarAlertaN = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Éxito!",
      text: "Nuevo usuario registrado correctamente.",
      timer: 5000,
      icon: "success",
    });
  };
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
  const mostrarAlertaError = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Error!",
      text: "No se pudo registrar.",
      timer: 5000,
      icon: "error",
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

  const sortedData = data.sort((a, b) => {
    if (a[sortField] < b[sortField]) {
      return order === "asc" ? -1 : 1;
    }
    if (a[sortField] > b[sortField]) {
      return order === "asc" ? 1 : -1;
    }
    return 0;
  });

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
    const subtitle = "Reporte Datos Becarios";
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
    const userData = data
      .map((iteb) => ({
        nom_b: `${iteb.nombre} ${iteb.apellido}`,
        email: iteb.email,
        institucion: iteb.institucion,
        carrera: iteb.carrera,
        anio: iteb.anio,
        celular: iteb.celular,
        ciudad: iteb.ciudad,
        direccion: iteb.direccion,
        nom_pad: iteb.nom_pad,
        nom_mad: iteb.nom_mad,
      }))
      .sort((a, b) => a.nom_b.localeCompare(b.nom_b)) // Ordenar por nombre en orden alfabético ascendente
      .map((iteb, nb) => ({
        it: nb + 1, // Asignar el índice de forma ascendente después de ordenar
        ...iteb, // Desestructurar el resto de las propiedades
      }));

    // Definir las columnas de la tabla
    const columns = [
      { header: "N°", dataKey: "it" },
      { header: "Nombre Becario", dataKey: "nom_b" },
      { header: "Correo", dataKey: "email" },
      { header: "Institución", dataKey: "institucion" },
      { header: "Carrera", dataKey: "carrera" },
      { header: "Año", dataKey: "anio" },
      { header: "Telf/Cel", dataKey: "celular" },
      { header: "Ciudad", dataKey: "ciudad" },
      { header: "Dirección", dataKey: "direccion" },
      { header: "Nombre Padre", dataKey: "nom_pad" },
      { header: "Nombre Madre", dataKey: "nom_mad" },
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
  ///Generar PDF perfil
  // Supongamos que tienes la foto de perfil como una URL o una base64
  const fotoPerfilURL = "URL_O_BASE64_DE_LA_FOTO_DE_PERFIL"; // Reemplaza con la URL o base64 real
  // const logos = "URL_O_BASE64_DEL_LOGO"; // Reemplaza con la URL o base64 real

  // Datos de ejemplo del usuario
  const userData = {
    nombre: "Juan",
    apellido: "Pérez",
    email: "juan.perez@example.com",
    institucion: "Universidad Nacional",
    carrera: "Ingeniería Informática",
    anio: "3ro",
    celular: "123456789",
    ciudad: "Ciudad Ejemplo",
    direccion: "Calle Falsa 123",
    nom_pad: "Carlos Pérez",
    nom_mad: "Ana Gómez",
    horario: [
      {
        dia: "Lunes",
        hora: "08:00 - 10:00",
        materia: "Cálculo I",
        aula: "A-101",
      },
      {
        dia: "Lunes",
        hora: "10:00 - 12:00",
        materia: "Programación I",
        aula: "B-205",
      },
      {
        dia: "Martes",
        hora: "09:00 - 11:00",
        materia: "Física I",
        aula: "C-302",
      },
      {
        dia: "Martes",
        hora: "11:00 - 13:00",
        materia: "Álgebra Lineal",
        aula: "A-105",
      },
      // Agrega más días y horas según sea necesario
    ],
  };
  //////
  const generateUserProfilePDF = () => {
    const doc = new jsPDF("portrait"); // Orientación vertical para un perfil de usuario

    // --- Encabezado (similar al ejemplo) ---
    doc.addImage(logos, "PNG", 10, 10, 20, 10);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    const title = "PERFIL DE USUARIO";
    const titleWidth = doc.getTextWidth(title);
    const x = (doc.internal.pageSize.width - titleWidth) / 2;
    doc.text(title, x, 20);
    doc.line(x, 21, x + titleWidth, 21);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    const fecha = new Date();
    const dia = fecha.getDate();
    const mes = fecha.getMonth() + 1;
    const año = fecha.getFullYear();
    doc.text(`Fecha: ${dia}/${mes}/${año}`, 10, 25);
    doc.setFont("helvetica", "bold");
    const usuarioText = `Usuario: ${userData.nombre} ${userData.apellido}`;
    const usuarioWidth = doc.getTextWidth(usuarioText);
    const usuarioX = doc.internal.pageSize.width - usuarioWidth - 10;
    doc.text(usuarioText, usuarioX, 35);
    doc.setFont("helvetica", "normal");
    // --- Fin del Encabezado ---

    // --- Foto de Perfil ---
    const photoSize = 40; // Tamaño de la foto en mm
    const photoX = doc.internal.pageSize.width - photoSize - 10; // Posición X para la foto (derecha)
    const photoY = 40; // Posición Y para la foto
    if (fotoPerfilURL) {
      doc.addImage(fotoPerfilURL, "JPEG", photoX, photoY, photoSize, photoSize);
    } else {
      // Si no hay foto, puedes agregar un placeholder o dejar el espacio en blanco
      doc.rect(photoX, photoY, photoSize, photoSize); // Dibujar un cuadrado como placeholder
      doc.text(
        "Sin Foto",
        photoX + photoSize / 2 - doc.getTextWidth("Sin Foto") / 2,
        photoY + photoSize / 2
      );
    }

    // --- Datos Personales ---
    let currentY = 40; // Posición Y inicial para los datos personales
    const margin = 10; // Margen izquierdo para los datos personales

    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Datos Personales:", margin, currentY);
    currentY += 5; // Espacio después del título

    doc.setFont("helvetica", "normal");
    doc.text(
      `Nombre Completo: ${userData.nombre} ${userData.apellido}`,
      margin,
      currentY
    );
    currentY += 5;
    doc.text(`Correo Electrónico: ${userData.email}`, margin, currentY);
    currentY += 5;
    doc.text(`Institución: ${userData.institucion}`, margin, currentY);
    currentY += 5;
    doc.text(`Carrera: ${userData.carrera}`, margin, currentY);
    currentY += 5;
    doc.text(`Año: ${userData.anio}`, margin, currentY);
    currentY += 5;
    doc.text(`Teléfono/Celular: ${userData.celular}`, margin, currentY);
    currentY += 5;
    doc.text(`Ciudad: ${userData.ciudad}`, margin, currentY);
    currentY += 5;
    doc.text(`Dirección: ${userData.direccion}`, margin, currentY);
    currentY += 5;
    doc.text(`Nombre del Padre: ${userData.nom_pad}`, margin, currentY);
    currentY += 5;
    doc.text(`Nombre de la Madre: ${userData.nom_mad}`, margin, currentY);
    currentY += 10; // Espacio antes del horario

    // --- Horario Escolar ---
    doc.setFont("helvetica", "bold");
    doc.text("Horario Escolar:", margin, currentY);
    currentY += 5; // Espacio después del título del horario

    const horarioColumns = [
      { header: "Día", dataKey: "dia" },
      { header: "Hora", dataKey: "hora" },
      { header: "Materia", dataKey: "materia" },
      { header: "Aula", dataKey: "aula" },
    ];

    doc.autoTable(horarioColumns, userData.horario, {
      startY: currentY,
      margin: { left: margin, right: 10 }, // Margen izquierdo y derecho
      bodyStyles: { fontSize: 9 },
      headStyles: { fontSize: 10, fillColor: [10, 49, 67] },
      // Puedes ajustar el ancho de las columnas si es necesario
      // columnStyles: {
      //     0: { cellWidth: 20 }, // Ancho para la columna "Día"
      //     1: { cellWidth: 30 }, // Ancho para la columna "Hora"
      //     2: { cellWidth: 60 }, // Ancho para la columna "Materia"
      //     3: { cellWidth: 20 }, // Ancho para la columna "Aula"
      // }
    });

    // Actualizar la posición Y después de la tabla
    currentY = doc.autoTable.previous.finalY + 10;

    // --- Número de página (similar al ejemplo) ---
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
  // Determina la fuente de la imagen
  const imageUrl = usuarioSeleccionado.foto
    ? `data:image/png;base64,${usuarioSeleccionado.foto}` // Si hay datos en usuarioSeleccionado.foto, úsalos como Base64
    : DefaultProfileImage; // Si no, usa la imagen por defecto importada

  return (
    <div id="main_content">
      <div className="tra">
        <div className="tra title-form">
          <h2 className>Listado Becarios</h2>
        </div>
        <div className="frm">
          <Button
            color="success"
            size="lg"
            onClick={() => abrirCerrarModalInsertar()}
          >
            <FaIcons.FaPlus /> Añadir
          </Button>
          &nbsp;&nbsp;
          <Button color="primary" size="lg" onClick={generatePDF}>
            <FaIcons.FaFileDownload /> Reporte
          </Button>
          &nbsp;&nbsp;
          {/* Otros elementos de tu componente */}
          <Button color="info" size="lg" onClick={generateUserProfilePDF}>
            <FaIcons.FaFileDownload /> Generar Perfil PDF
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
                <span onClick={() => handleSortingChange("nombre")}>
                  Nombres
                  {sortField === "nombre" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "nombre" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("apellido")}>
                  Apellidos
                  {sortField === "apellido" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "apellido" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("id_bec")}>
                  ID Usuario
                  {sortField === "id_bec" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "id_bec" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("email")}>
                  Correo
                  {sortField === "email" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "email" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("contrasena_lit")}>
                  Clave
                  {sortField === "contrasena_lit" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "contrasena_lit" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("celular")}>
                  Celular
                  {sortField === "celular" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "celular" && order === "desc" ? (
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
                <td>{Usuario.nombre}</td>
                <td>{Usuario.apellido}</td>
                <td>{Usuario.id_bec}</td>
                <td>{Usuario.email}</td>
                <td>{Usuario.contrasena_lit}</td>
                <td>{Usuario.celular}</td>
                <td>
                  {/* <button className="btn btn-primary" onClick={toggleModal}>
                    Ver Perfil de Usuario
                  </button> */}
                  <button
                    className="btn btn-primary"
                    onClick={() => seleccionarUsuario(Usuario, "Perfil")}
                  >
                    Ver Perfil
                  </button>{" "}
                  {"  "}
                  <button
                    className="btn btn-warning"
                    onClick={() => seleccionarUsuario(Usuario, "Editar")}
                  >
                    Editar
                  </button>{" "}
                  {"  "}
                  <button
                    className="btn btn-danger"
                    onClick={() => seleccionarUsuario(Usuario, "Eliminar")}
                  >
                    Eliminar
                  </button>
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
              <Row className="mb-4 align-items-center">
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
                  <h4>
                    {usuarioSeleccionado.nombre} {usuarioSeleccionado.apellido}
                  </h4>
                  <p>
                    <strong>Correo:</strong> {usuarioSeleccionado.email}
                    <br></br>
                    <strong>Carrera:</strong> {usuarioSeleccionado.carrera}
                    <br></br>
                    <strong>Año:</strong> {usuarioSeleccionado.horario_anio}
                    <br></br>
                    <strong>Semestre:</strong>{" "}
                    {usuarioSeleccionado.horario_semestre}
                  </p>
                </Col>
              </Row>

              <Row className="mb-4">
                <Col md="12">
                  {/* Más Datos Personales en una Card */}
                  <Card>
                    <CardBody>
                      <CardTitle tag="h5">Información Adicional</CardTitle>
                      <CardText>
                        <strong>Teléfono/Celular:</strong>{" "}
                        {usuarioSeleccionado.celular} <br />
                        <strong>Ciudad:</strong> {usuarioSeleccionado.ciudad}{" "}
                        <br />
                        <strong>Dirección:</strong>{" "}
                        {usuarioSeleccionado.direccion} <br />
                        <strong>Nombre del Padre:</strong>{" "}
                        {usuarioSeleccionado.nom_pad} <br />
                        <strong>Nombre de la Madre:</strong>{" "}
                        {usuarioSeleccionado.nom_mad}
                      </CardText>
                    </CardBody>
                  </Card>
                </Col>
              </Row>

              <Row>
                <Col md="12">
                  {/* Horario Escolar en una Tabla */}
                  <Card>
                    <CardBody>
                      <CardTitle tag="h5">Horario Escolar</CardTitle>
                      <Table bordered>
                        <thead>
                          <tr>
                            <th>Materia</th>
                            <th>Día</th>
                            <th>Hora</th>
                          </tr>
                        </thead>
                        <tbody>
                          {/* Fila A */}
                          {usuarioSeleccionado.mat_a1 &&
                            usuarioSeleccionado.mat_a1 !== "null" && (
                              <tr>
                                <td>{usuarioSeleccionado.mat_a1}</td>
                                <td>{usuarioSeleccionado.dias_a1}</td>
                                <td>
                                  {/* Mostrar hor_a1 solo si tiene un valor válido */}
                                  {usuarioSeleccionado.hor_a1 &&
                                    usuarioSeleccionado.hor_a1 !== "null" &&
                                    usuarioSeleccionado.hor_a1}

                                  {/* Mostrar separador si hor_a1 tiene valor Y hor_a2 tiene valor */}
                                  {usuarioSeleccionado.hor_a1 &&
                                    usuarioSeleccionado.hor_a1 !== "null" &&
                                    usuarioSeleccionado.hor_a2 &&
                                    usuarioSeleccionado.hor_a2 !== "null" &&
                                    " - "}

                                  {/* Mostrar hor_a2 solo si tiene un valor válido */}
                                  {usuarioSeleccionado.hor_a2 &&
                                    usuarioSeleccionado.hor_a2 !== "null" &&
                                    usuarioSeleccionado.hor_a2}

                                  {/* Mostrar separador si (hor_a1 O hor_a2 tienen valor) Y hor_a3 tiene valor */}
                                  {((usuarioSeleccionado.hor_a1 &&
                                    usuarioSeleccionado.hor_a1 !== "null") ||
                                    (usuarioSeleccionado.hor_a2 &&
                                      usuarioSeleccionado.hor_a2 !== "null")) &&
                                    usuarioSeleccionado.hor_a3 &&
                                    usuarioSeleccionado.hor_a3 !== "null" &&
                                    " - "}

                                  {/* Mostrar hor_a3 solo si tiene un valor válido */}
                                  {usuarioSeleccionado.hor_a3 &&
                                    usuarioSeleccionado.hor_a3 !== "null" &&
                                    usuarioSeleccionado.hor_a3}
                                </td>
                              </tr>
                            )}

                          {/* Fila B */}
                          {usuarioSeleccionado.mat_b1 &&
                            usuarioSeleccionado.mat_b1 !== "null" && (
                              <tr>
                                <td>{usuarioSeleccionado.mat_b1}</td>
                                <td>{usuarioSeleccionado.dias_b1}</td>
                                <td>
                                  {/* Mostrar hor_b1 solo si tiene un valor válido */}
                                  {usuarioSeleccionado.hor_b1 &&
                                    usuarioSeleccionado.hor_b1 !== "null" &&
                                    usuarioSeleccionado.hor_b1}

                                  {/* Mostrar separador si hor_b1 tiene valor Y hor_b2 tiene valor */}
                                  {usuarioSeleccionado.hor_b1 &&
                                    usuarioSeleccionado.hor_b1 !== "null" &&
                                    usuarioSeleccionado.hor_b2 &&
                                    usuarioSeleccionado.hor_b2 !== "null" &&
                                    " - "}

                                  {/* Mostrar hor_b2 solo si tiene un valor válido */}
                                  {usuarioSeleccionado.hor_b2 &&
                                    usuarioSeleccionado.hor_b2 !== "null" &&
                                    usuarioSeleccionado.hor_b2}

                                  {/* Mostrar separador si (hor_b1 O hor_b2 tienen valor) Y hor_b3 tiene valor */}
                                  {((usuarioSeleccionado.hor_b1 &&
                                    usuarioSeleccionado.hor_b1 !== "null") ||
                                    (usuarioSeleccionado.hor_b2 &&
                                      usuarioSeleccionado.hor_b2 !== "null")) &&
                                    usuarioSeleccionado.hor_b3 &&
                                    usuarioSeleccionado.hor_b3 !== "null" &&
                                    " - "}

                                  {/* Mostrar hor_b3 solo si tiene un valor válido */}
                                  {usuarioSeleccionado.hor_b3 &&
                                    usuarioSeleccionado.hor_b3 !== "null" &&
                                    usuarioSeleccionado.hor_b3}
                                </td>
                              </tr>
                            )}

                          {/* Fila C */}
                          {usuarioSeleccionado.mat_c1 &&
                            usuarioSeleccionado.mat_c1 !== "null" && (
                              <tr>
                                <td>{usuarioSeleccionado.mat_c1}</td>
                                <td>{usuarioSeleccionado.dias_c1}</td>
                                <td>
                                  {usuarioSeleccionado.hor_c1 &&
                                    usuarioSeleccionado.hor_c1 !== "null" &&
                                    usuarioSeleccionado.hor_c1}
                                  {usuarioSeleccionado.hor_c1 &&
                                    usuarioSeleccionado.hor_c1 !== "null" &&
                                    usuarioSeleccionado.hor_c2 &&
                                    usuarioSeleccionado.hor_c2 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_c2 &&
                                    usuarioSeleccionado.hor_c2 !== "null" &&
                                    usuarioSeleccionado.hor_c2}
                                  {((usuarioSeleccionado.hor_c1 &&
                                    usuarioSeleccionado.hor_c1 !== "null") ||
                                    (usuarioSeleccionado.hor_c2 &&
                                      usuarioSeleccionado.hor_c2 !== "null")) &&
                                    usuarioSeleccionado.hor_c3 &&
                                    usuarioSeleccionado.hor_c3 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_c3 &&
                                    usuarioSeleccionado.hor_c3 !== "null" &&
                                    usuarioSeleccionado.hor_c3}
                                </td>
                              </tr>
                            )}

                          {/* Fila D */}
                          {usuarioSeleccionado.mat_d1 &&
                            usuarioSeleccionado.mat_d1 !== "null" && (
                              <tr>
                                <td>{usuarioSeleccionado.mat_d1}</td>
                                <td>{usuarioSeleccionado.dias_d1}</td>
                                <td>
                                  {usuarioSeleccionado.hor_d1 &&
                                    usuarioSeleccionado.hor_d1 !== "null" &&
                                    usuarioSeleccionado.hor_d1}
                                  {usuarioSeleccionado.hor_d1 &&
                                    usuarioSeleccionado.hor_d1 !== "null" &&
                                    usuarioSeleccionado.hor_d2 &&
                                    usuarioSeleccionado.hor_d2 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_d2 &&
                                    usuarioSeleccionado.hor_d2 !== "null" &&
                                    usuarioSeleccionado.hor_d2}
                                  {((usuarioSeleccionado.hor_d1 &&
                                    usuarioSeleccionado.hor_d1 !== "null") ||
                                    (usuarioSeleccionado.hor_d2 &&
                                      usuarioSeleccionado.hor_d2 !== "null")) &&
                                    usuarioSeleccionado.hor_d3 &&
                                    usuarioSeleccionado.hor_d3 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_d3 &&
                                    usuarioSeleccionado.hor_d3 !== "null" &&
                                    usuarioSeleccionado.hor_d3}
                                </td>
                              </tr>
                            )}

                          {/* Fila E */}
                          {usuarioSeleccionado.mat_e1 &&
                            usuarioSeleccionado.mat_e1 !== "null" && (
                              <tr>
                                <td>{usuarioSeleccionado.mat_e1}</td>
                                <td>{usuarioSeleccionado.dias_e1}</td>
                                <td>
                                  {usuarioSeleccionado.hor_e1 &&
                                    usuarioSeleccionado.hor_e1 !== "null" &&
                                    usuarioSeleccionado.hor_e1}
                                  {usuarioSeleccionado.hor_e1 &&
                                    usuarioSeleccionado.hor_e1 !== "null" &&
                                    usuarioSeleccionado.hor_e2 &&
                                    usuarioSeleccionado.hor_e2 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_e2 &&
                                    usuarioSeleccionado.hor_e2 !== "null" &&
                                    usuarioSeleccionado.hor_e2}
                                  {((usuarioSeleccionado.hor_e1 &&
                                    usuarioSeleccionado.hor_e1 !== "null") ||
                                    (usuarioSeleccionado.hor_e2 &&
                                      usuarioSeleccionado.hor_e2 !== "null")) &&
                                    usuarioSeleccionado.hor_e3 &&
                                    usuarioSeleccionado.hor_e3 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_e3 &&
                                    usuarioSeleccionado.hor_e3 !== "null" &&
                                    usuarioSeleccionado.hor_e3}
                                </td>
                              </tr>
                            )}

                          {/* Fila F */}
                          {usuarioSeleccionado.mat_f1 &&
                            usuarioSeleccionado.mat_f1 !== "null" && (
                              <tr>
                                <td>{usuarioSeleccionado.mat_f1}</td>
                                <td>{usuarioSeleccionado.dias_f1}</td>
                                <td>
                                  {usuarioSeleccionado.hor_f1 &&
                                    usuarioSeleccionado.hor_f1 !== "null" &&
                                    usuarioSeleccionado.hor_f1}
                                  {usuarioSeleccionado.hor_f1 &&
                                    usuarioSeleccionado.hor_f1 !== "null" &&
                                    usuarioSeleccionado.hor_f2 &&
                                    usuarioSeleccionado.hor_f2 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_f2 &&
                                    usuarioSeleccionado.hor_f2 !== "null" &&
                                    usuarioSeleccionado.hor_f2}
                                  {((usuarioSeleccionado.hor_f1 &&
                                    usuarioSeleccionado.hor_f1 !== "null") ||
                                    (usuarioSeleccionado.hor_f2 &&
                                      usuarioSeleccionado.hor_f2 !== "null")) &&
                                    usuarioSeleccionado.hor_f3 &&
                                    usuarioSeleccionado.hor_f3 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_f3 &&
                                    usuarioSeleccionado.hor_f3 !== "null" &&
                                    usuarioSeleccionado.hor_f3}
                                </td>
                              </tr>
                            )}

                          {/* Fila G */}
                          {usuarioSeleccionado.mat_g1 &&
                            usuarioSeleccionado.mat_g1 !== "null" && (
                              <tr>
                                <td>{usuarioSeleccionado.mat_g1}</td>
                                <td>{usuarioSeleccionado.dias_g1}</td>
                                <td>
                                  {usuarioSeleccionado.hor_g1 &&
                                    usuarioSeleccionado.hor_g1 !== "null" &&
                                    usuarioSeleccionado.hor_g1}
                                  {usuarioSeleccionado.hor_g1 &&
                                    usuarioSeleccionado.hor_g1 !== "null" &&
                                    usuarioSeleccionado.hor_g2 &&
                                    usuarioSeleccionado.hor_g2 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_g2 &&
                                    usuarioSeleccionado.hor_g2 !== "null" &&
                                    usuarioSeleccionado.hor_g2}
                                  {((usuarioSeleccionado.hor_g1 &&
                                    usuarioSeleccionado.hor_g1 !== "null") ||
                                    (usuarioSeleccionado.hor_g2 &&
                                      usuarioSeleccionado.hor_g2 !== "null")) &&
                                    usuarioSeleccionado.hor_g3 &&
                                    usuarioSeleccionado.hor_g3 !== "null" &&
                                    " - "}
                                  {usuarioSeleccionado.hor_g3 &&
                                    usuarioSeleccionado.hor_g3 !== "null" &&
                                    usuarioSeleccionado.hor_g3}
                                </td>
                              </tr>
                            )}
                        </tbody>
                      </Table>
                    </CardBody>
                  </Card>
                </Col>
              </Row>
            </Container>
          </ModalBody>
          <ModalFooter>
            <Button
              color="danger"
              size="lg"
              onClick={() => abrirCerrarModalVerPerfil()}
            >
              Cerrar
            </Button>
          </ModalFooter>
        </Modal>
        {/* Modal añadir usuario */}
        <Modal isOpen={modalInsertar}>
          <ModalHeader className="header_mo">Insertar Usuario</ModalHeader>
          <ModalBody>
            <Form>
              <FormGroup>
                <Label>Nombres: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="nombre"
                  value={usuarioSeleccionado.nombre}
                  onChange={handleChange}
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
                  value={usuarioSeleccionado.apellido}
                  onChange={handleChange}
                />
                {!isValid.apellido && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
              <FormGroup>
                <Label>Id Usuario: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="id_bec"
                  value={usuarioSeleccionado.id_bec}
                  onChange={handleChange}
                />{" "}
                {!isValid.id_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
              <Label>Correo: </Label>
              <Input
                type="text"
                className="form-control"
                name="email"
                value={usuarioSeleccionado.email}
                onChange={handleChange}
              />
              {!isValid.email && (
                <span style={{ color: "red" }}>Correo no válido</span>
              )}
              <FormGroup>
                <Label>Clave: </Label>
                <Input
                  type="password"
                  className="form-control"
                  name="contrasena_lit"
                  value={usuarioSeleccionado.contrasena_lit}
                  onChange={handleChange}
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
                  value={usuarioSeleccionado.celular}
                  onChange={handleChange}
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
              onClick={(e) => peticionPost(e)}
              disabled={
                !isValid.nombre ||
                !isValid.apellido ||
                !isValid.id_bec ||
                !isValid.email ||
                !isValid.celular ||
                !isValid.contrasena_lit
              }
            >
              Guardar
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
        {/* Modal Editar */}
        <Modal isOpen={modalEditar}>
          <ModalHeader className="header_mo">Modificar Usuario</ModalHeader>
          <ModalBody>
            <Form>
              <FormGroup>
                <Label>
                  Nombres:{usuarioSeleccionado && usuarioSeleccionado.id_bec}
                </Label>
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
                  type="password"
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
                !isValid.id_bec ||
                !isValid.email ||
                !isValid.celular ||
                !isValid.contrasena_lit
              }
            >
              Editar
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
          <ModalHeader className="header_mo">Eliminar Becario</ModalHeader>
          <ModalBody>
            ¿Estás seguro que deseas eliminar el Usuario{" "}
            {usuarioSeleccionado && usuarioSeleccionado.nombre}?
          </ModalBody>
          <ModalFooter>
            <Button
              color="success"
              size="lg"
              onClick={() => peticionDelete(usuarioSeleccionado.id_bec)}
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

export default ListUser;
