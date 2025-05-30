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
    /////
    inst_post: "",
    tipcol_post: "",
    gradcol_post: "",
    prom_post: "",
    trab_post: "",
    instsup_post: "",
    dirinst_post: "",
    tipinst_post: "",
    paginst_post: "",
    anioing_post: "",
    matri_post: "",
    carr_post: "",
    semcurs_post: "",
    prom1_post: "",
    prom2_post: "",
    prom3_post: "",
    prom4_post: "",
    promA1_post: "",
    promA2_post: "",
    xqcarr_post: "",
    gast_post: "",
    semanio_post: "",
    turnstu_post: "",
    diststu_post: "",
    xqmedio_post: "",
    cuartpag_post: "",
    otract_post: "",
    nomp_post: "",
    edadp_post: "",
    celp_post: "",
    profp_post: "",
    trabp_post: "",
    actp_post: "",
    htrabp_post: "",
    ingp_post: "",
    nomm_post: "",
    edadm_post: "",
    celm_post: "",
    profm_post: "",
    trabm_post: "",
    actm_post: "",
    htrabm_post: "",
    ingm_post: "",
    dirpm_post: "",
    vivepm_post: "",
    casapm_post: "",
    alqpm_post: "",
    pagalq_post: "",
    ayubec_post: "",
    quienbec_post: "",
    herm_post: "",
    hermm_post: "",
    hermv_post: "",
    herm1: "",
    herm2: "",
    herm3: "",
    herm4: "",
    acther1: "",
    acther2: "",
    acther3: "",
    acther4: "",
    igle_post: "",
    junmen_post: "",
    congdep_post: "",
    nompast_post: "",
    celpast_post: "",
    pregI1_post: "",
    pregI2_post: "",
    pregI3_post: "",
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
    // console.log("Usuario seleccionado:", Usuario);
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
        console.warn("Caso no reconocido:", caso);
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
  // Función auxiliar para verificar y asegurar espacio en la página
  function ensureSpace(doc, requiredSpace) {
    const pageHeight = doc.internal.pageSize.getHeight();
    const currentY = doc.autoTable.previous ? doc.autoTable.previous.finalY : 0;
    if (currentY + requiredSpace > pageHeight - 10) {
      doc.addPage();
      return 20;
    }
    const minY = 45;
    return Math.max(currentY, minY);
  }

  // ==========================
  // Función para generar el PDF
  // ==========================
  const generatePDFPerfil = (usuario) => {
    // Usa los datos del usuario directamente, por ejemplo:
    // console.log("Generando PDF con usuario:", usuario);
    const doc = new jsPDF("portrait");
    const pageWidth = doc.internal.pageSize.getWidth();

    // ==============================
    // 1. CABECERA: Título, fecha e imágenes
    // ==============================
    const logoWidth = 30;
    const logoHeight = 30;
    const marginTop = 10;

    // Imagen izquierda
    if (logos2) {
      doc.addImage(logos2, "JPEG", 10, marginTop + 5, logoWidth, logoHeight);
    }
    // Puedes agregar otra imagen a la derecha si quieres
    const margin2Top = 35;
    doc.addImage(
      logos,
      "PNG",
      pageWidth - logoWidth - 10,
      margin2Top,
      logoWidth,
      logoHeight
    );

    // --- Título centrado "Fundación Cuáquera para la Educación en Bolivia" ---
    const mainTitle = "Fundación Cuáquera para la Educación en Bolivia"; // Tu título principal
    const titleFontSize = 14;
    doc.setFontSize(titleFontSize);
    const titleWidth = doc.getTextWidth(mainTitle);
    const titleX = (pageWidth - titleWidth) / 2;
    const titleY = marginTop + logoHeight / 2 + 4;

    // Dibujar el título principal
    doc.text(mainTitle, titleX, titleY);

    // Línea debajo del título principal
    doc.setLineWidth(0.5);
    doc.line(titleX, titleY + 2, titleX + titleWidth, titleY + 2);

    // --- Añadir el título "Programa de Becas 2013" con línea subrayada debajo ---
    const subTitle1 = "Programa de Becas 2013";
    const subTitle1Size = 14;
    doc.setFontSize(subTitle1Size);
    const subTitle1Width = doc.getTextWidth(subTitle1);
    const subTitle1X = (pageWidth - subTitle1Width) / 2;
    const subTitle1Y = titleY + 7; // Espacio debajo del título principal, ajusta si es necesario

    // Dibujar el título "Programa de Becas 2013"
    doc.text(subTitle1, subTitle1X, subTitle1Y);

    // Línea subrayada debajo del "Programa de Becas 2013"
    doc.setLineWidth(0.5);
    doc.line(
      subTitle1X,
      subTitle1Y + 2,
      subTitle1X + subTitle1Width,
      subTitle1Y + 2
    );

    // --- Añadir el segundo título "Formulario de Solicitud de Beca" sin subrayado ---
    const subTitle2 = "Formulario de Solicitud de Beca";
    const subTitle2Size = 14;
    doc.setFontSize(subTitle2Size);
    const subTitle2Width = doc.getTextWidth(subTitle2);
    const subTitle2X = (pageWidth - subTitle2Width) / 2;
    const subTitle2Y = subTitle1Y + 15; // Espacio debajo del primer subtítulo

    // Dibujar "Formulario de Solicitud de Beca"
    doc.text(subTitle2, subTitle2X, subTitle2Y);

    // --- Posicionar la fecha en la esquina superior izquierda ---
    const fecha = new Date();
    const dia = fecha.getDate().toString().padStart(2, "0");
    const mes = (fecha.getMonth() + 1).toString().padStart(2, "0");
    const año = fecha.getFullYear();
    const fechaTexto = `Fecha: ${dia}/${mes}/${año}`;

    // Posición en la esquina superior izquierda
    const fechaX = marginTop;
    const fechaY = marginTop + 4; // Ajusta si quieres más espacio

    // Dibujar la fecha
    doc.setFontSize(9);
    doc.text(fechaTexto, fechaX, fechaY);

    // Control de posición vertical
    let currentY = subTitle2Y + 15;

    // ==============================
    // Función para agregar sección con subtítulo y tabla
    // ==============================
    const addSection = (subtitle, data) => {
      // Reiniciar autoTable para evitar errores o posiciones incorrectas
      doc.autoTable.previous = null;

      // Añadir subtítulo centrado
      doc.setFontSize(12);
      currentY = Math.max(ensureSpace(doc, 20), currentY);
      doc.text(subtitle, 10, currentY);
      currentY += 4;

      // Añadir tabla
      const startY = currentY;
      doc.autoTable({
        startY: startY,
        head: [["Descripción", "Dato", "Descripción", "Dato"]],
        body: data.map((row) => [row.campo, row.valor, row.info3, row.info4]),
        styles: { fontSize: 10 },
        headStyles: { fillColor: [10, 49, 67] },
        margin: { left: 10, right: 10 },
        theme: "grid",
      });
      currentY = doc.autoTable.previous.finalY + 8;
    };

    // Datos de ejemplo - ajusta según tus datos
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
      ////
      inst_post,
      tipcol_post,
      gradcol_post,
      prom_post,
      trab_post,
      instsup_post,
      dirinst_post,
      tipinst_post,
      paginst_post,
      anioing_post,
      matri_post,
      carr_post,
      semcurs_post,
      prom1_post,
      prom2_post,
      prom3_post,
      prom4_post,
      promA1_post,
      promA2_post,
      xqcarr_post,
      gast_post,
      semanio_post,
      turnstu_post,
      diststu_post,
      xqmedio_post,
      cuartpag_post,
      otract_post,
      nomp_post,
      edadp_post,
      celp_post,
      profp_post,
      trabp_post,
      actp_post,
      htrabp_post,
      ingp_post,
      nomm_post,
      edadm_post,
      celm_post,
      profm_post,
      trabm_post,
      actm_post,
      htrabm_post,
      ingm_post,
      dirpm_post,
      vivepm_post,
      casapm_post,
      alqpm_post,
      pagalq_post,
      ayubec_post,
      quienbec_post,
      herm_post,
      hermm_post,
      hermv_post,
      herm1,
      herm2,
      herm3,
      herm4,
      acther1,
      acther2,
      acther3,
      acther4,
      igle_post,
      junmen_post,
      congdep_post,
      nompast_post,
      celpast_post,
      pregI1_post,
      pregI2_post,
      pregI3_post,
    } = usuario;

    const datosPersonales = [
      {
        campo: "Apellido(s):",
        valor: `${apellido_post}`,
        info3: "Nombre(s):",
        info4: `${nombre_post}`,
      },
      { campo: "CI:", valor: ci_bec_post, info3: "", info4: "" },
    ];

    const datosCentroEstudios = [
      {
        campo: "N° Registro Estudiante:",
        valor: matri_post,
        info3: "Centro de Estudio:",
        info4: instsup_post,
      },
      {
        campo: "Facultad:",
        valor: "",
        info3: "Carrera:",
        info4: carr_post,
      },
      {
        campo: "Tipo de centro:",
        valor: tipinst_post,
        info3: "Tipo de carrera:",
        info4: "",
      },
      {
        campo: "Departamento:",
        valor: "",
        info3: "Provincia:",
        info4: "",
      },
      {
        campo: "Localidad:",
        valor: "",
        info3: "Dirección (Zona/Calle/N°):",
        info4: dir_post,
      },
      {
        campo: "Semestres de la carrera:",
        valor: semanio_post,
        info3: "Semestre ingreso:",
        info4: "",
      },
      {
        campo: "Último semestre vencido:",
        valor: semcurs_post,
        info3: "",
        info4: "",
      },
    ];

    const datosPadres = [
      {
        campo: "Apellido(s) y nombre(s) del padre:",
        valor: nomp_post,
        info3: "CI:",
        info4: "",
      },
      {
        campo: "Teléfono/Celular:",
        valor: celp_post,
        info3: "Ciudad proced.:",
        info4: "",
      },
      {
        campo: "Provincia:",
        valor: "",
        info3: "Localidad:",
        info4: "",
      },
      {
        campo: "Ocupación actual(explique brevemente):",
        valor: profp_post,
        info3: "",
        info4: "",
      },
      {
        campo: "Apellido(s) y nombre(s) de la madre:",
        valor: nomm_post,
        info3: "CI:",
        info4: "",
      },
      {
        campo: "Teléfono/Celular:",
        valor: celm_post,
        info3: "Ciudad proced.:",
        info4: "",
      },
      {
        campo: "Provincia:",
        valor: "",
        info3: "Localidad:",
        info4: "",
      },
      {
        campo: "Ocupación actual(explique brevemente):",
        valor: profm_post,
        info3: "",
        info4: "",
      },
    ];

    const datosBeca = [
      {
        campo: "Si/No:",
        valor: "",
        info3: "Tipo de beca:",
        info4: "",
      },
      { campo: "Lugar:", valor: "", info3: "", info4: "" },
    ];

    // ==============================
    // Agregar secciones en orden
    // ==============================
    addSection(" 1.- Datos Personales", datosPersonales);
    addSection(" 2.- Datos Centro de Estudios", datosCentroEstudios);
    addSection(" 3.- Datos Padres", datosPadres);
    addSection(" 4.- Obtuvo Alguna Beca Anteriormente", datosBeca);

    // Puedes seguir agregando más secciones aquí

    // ==============================
    // Número de páginas
    // ==============================
    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(9);
      doc.text(
        `Página ${i} de ${totalPages}`,
        10,
        doc.internal.pageSize.getHeight() - 10
      );
    }

    // Mostrar en ventana
    const pdfBlob = doc.output("blob");
    const url = URL.createObjectURL(pdfBlob);
    window.open(url, "_blank");
  };
  /////
  const handleVerClick = (usuario) => {
    // console.log("Usuario para generar PDF:", usuario);
    generatePDFPerfil(usuario);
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
              onClick={() => handleVerClick(usuarioSeleccionado)}
            >
              Ver Completo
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
