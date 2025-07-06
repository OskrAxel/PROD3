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
    imagen_post: "",
    nombre_post: "",
    apellido_post: "",
    ci_bec_post: "",
    reg_estud_post: "",
    instsup_post: "",
    fac_inst_post: "",
    dirinst_post: "",
    totsemanio_post: "",
    semanioing_post: "",
    tipinst_post: "",
    tipcarr_post: "",
    depainst_post: "",
    provinst_post: "",
    locainst_post: "",
    carr_post: "",
    semcurs_post: "",
    nom_pad_post: "",
    ci_pad_post: "",
    tel_pad_post: "",
    ciu_pad_post: "",
    prov_pad_post: "",
    loc_pad_post: "",
    ocu_pad_post: "",
    nom_mad_post: "",
    ci_mad_post: "",
    tel_mad_post: "",
    ciu_mad_post: "",
    prov_mad_post: "",
    loc_mad_post: "",
    ocu_mad_post: "",
    bec_sino_post: "",
    tipo_bec_post: "",
    lug_bec_post: "",
    preg_cinco_post: "",
    preg_seis_post: "",
    preg_siete_post: "",
    preg_ocho_post: "",
    preg_nueve_post: "",
    preg_diez_post: "",
    lug_post: "",
    fec_post: "",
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
        var dataNueva = [...dataP]; // Clonar el array si quieres mantener inmutabilidad
        dataNueva.forEach((Usuario) => {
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

  ///GENERAR PDF INFORME
  const generatePDF = () => {
    // Crear un nuevo documento PDF en orientación horizontal (landscape)
    const doc = new jsPDF("landscape");

    // Propiedades del documento (puedes incluir título, autor, etc.)
    doc.setProperties({
      title: "Reporte Listado Postulantes",
      author: "BQEF",
      subject: "Reporte de datos",
      keywords: "postulantes, reporte, datos",
      creator: "jsPDF",
    });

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
    const usuarioText = "Usuario: Administrador Sistema";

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
        carr_post: iteb.carr_post,
        instsup_post: iteb.instsup_post,
        dirinst_post: iteb.dirinst_post,
        ci_bec_post: iteb.ci_bec_post,
        nom_pad_post: iteb.nom_pad_post,
        tel_pad_post: iteb.tel_pad_post,
        nom_mad_post: iteb.nom_mad_post,
        tel_mad_post: iteb.tel_mad_post,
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
      { header: "Carrera", dataKey: "carr_post" },
      { header: "N. Institución", dataKey: "instsup_post" },
      { header: "D. Institución", dataKey: "dirinst_post" },
      { header: "CI Identidad", dataKey: "ci_bec_post" },
      { header: "Nombre padre", dataKey: "nom_pad_post" },
      { header: "Cel/tel padre", dataKey: "tel_pad_post" },
      { header: "Nombre madre", dataKey: "nom_mad_post" },
      { header: "Cel/tel madre", dataKey: "tel_mad_post" },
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

  // Función para agregar preguntas y respuestas en formato texto simple
  function addQuestionsAndAnswers(doc, startY, questions) {
    const lineHeight = 8; // altura de cada línea
    const maxWidth = 180; // ancho máximo en mm para ajustar el texto (ajusta si es necesario)
    let currentY = startY;

    questions.forEach((item) => {
      // Asegúrate de que los textos sean cadenas
      const questionText = String(item.pregunta || "");
      const answerText = String(item.respuesta || "");

      // Split question y answer en varias líneas si son muy largos
      const questionLines = doc.splitTextToSize(questionText, maxWidth);
      const answerLines = doc.splitTextToSize(answerText, maxWidth);

      // Calcula altura total que ocuparán esas líneas
      const totalQuestionHeight = questionLines.length * lineHeight;
      const totalAnswerHeight = answerLines.length * lineHeight;

      // Verifica si hay espacio en la página, si no, añade página
      if (
        currentY + totalQuestionHeight + totalAnswerHeight + 4 >
        doc.internal.pageSize.getHeight() - 10
      ) {
        doc.addPage();
        currentY = 20;
      }

      // Escribir la pregunta en negrita (puedes poner en bold solo la palabra "Pregunta:" si quieres)
      doc.setFontSize(10);
      doc.setFont("Helvetica", "bold");
      questionLines.forEach((line, index) => {
        if (index === 0) {
          // Primera línea en negrita
          doc.text(line, 10, currentY);
        } else {
          // Líneas siguientes en normal o en el mismo estilo
          doc.setFont("Helvetica", "bold");
          doc.text(line, 10, currentY);
        }
        currentY += lineHeight;
      });

      // Escribir la respuesta en normal
      doc.setFontSize(10);
      doc.setFont("Helvetica", "normal");
      answerLines.forEach((line) => {
        doc.text(line, 10, currentY);
        currentY += lineHeight;
      });

      // Añadir un espacio después de cada par
      currentY += 4;
    });
  }

  // ==========================
  // Función para generar el PDF
  // ==========================
  const generatePDFPerfil = (usuario) => {
    // Usa los datos del usuario directamente, por ejemplo:
    // console.log("Generando PDF con usuario:", usuario);
    const doc = new jsPDF("portrait");

    // Propiedades del documento (puedes incluir título, autor, etc.)
    doc.setProperties({
      title: " Formulario de Solicitud de Beca",
      author: "BQEF",
      subject: "Formulario de datos",
      keywords: "postulante, formulario, datos",
      creator: "jsPDF",
    });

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
    // Define las coordenadas y dimensiones
    const x = pageWidth - logoWidth - 10;
    const y = margin2Top;
    // Opcional: margen en píxeles para el borde negro
    const borderMargin = 2; // ajusta este valor para el grosor del borde
    // Define el grosor del borde si quieres
    // La línea por defecto suele ser de 0.2 mm, pero puedes ajustarla
    doc.setLineWidth(0.5); // opcional, ajusta según tu preferencia

    // Configura el color del borde a negro
    doc.setDrawColor(0, 0, 0);

    // Dibuja solo el borde (sin relleno)
    doc.rect(
      x - borderMargin,
      y - borderMargin,
      logoWidth + 2 * borderMargin,
      logoHeight + 2 * borderMargin
    );

    // Agrega la imagen encima del borde
    doc.addImage(imageUrl, "PNG", x, y, logoWidth, logoHeight);

    // --- Título centrado "Fundación Cuáquera para la Educación en Bolivia" ---
    const mainTitle = "Fundación Cuáquera para la Educación en Bolivia"; // Tu título principal
    const titleFontSize = 12;
    doc.setFontSize(titleFontSize);
    const titleWidth = doc.getTextWidth(mainTitle);
    const titleX = (pageWidth - titleWidth) / 2;
    const titleY = marginTop + logoHeight / 2 + 4;

    // Dibujar el título principal
    doc.text(mainTitle, titleX, titleY);

    // Línea debajo del título principal
    doc.setLineWidth(0.5);
    doc.line(titleX, titleY + 1, titleX + titleWidth, titleY + 1);

    // --- Añadir el título "Programa de Becas 2013" con línea subrayada debajo ---
    const subTitle1 = "Programa de Becas 2013";
    const subTitle1Size = 12;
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
      subTitle1Y + 1,
      subTitle1X + subTitle1Width,
      subTitle1Y + 1
    );

    // --- Añadir el segundo título "Formulario de Solicitud de Beca" sin subrayado ---
    const subTitle2 = "Formulario de Solicitud de Beca";
    const subTitle2Size = 12;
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
      doc.setFontSize(10);
      doc.setFont("Helvetica", "bold");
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
        // theme: "grid",
      });
      currentY = doc.autoTable.previous.finalY + 8;
    };

    // Datos de ejemplo - ajusta según tus datos
    const {
      nombre_post,
      apellido_post,
      ci_bec_post,
      reg_estud_post,
      instsup_post,
      fac_inst_post,
      dirinst_post,
      totsemanio_post,
      semanioing_post,
      tipinst_post,
      tipcarr_post,
      depainst_post,
      provinst_post,
      locainst_post,
      carr_post,
      semcurs_post,
      nom_pad_post,
      ci_pad_post,
      tel_pad_post,
      ciu_pad_post,
      prov_pad_post,
      loc_pad_post,
      ocu_pad_post,
      nom_mad_post,
      ci_mad_post,
      tel_mad_post,
      ciu_mad_post,
      prov_mad_post,
      loc_mad_post,
      ocu_mad_post,
      bec_sino_post,
      tipo_bec_post,
      lug_bec_post,
      preg_cinco_post,
      preg_seis_post,
      preg_siete_post,
      preg_ocho_post,
      preg_nueve_post,
      preg_diez_post,
      lug_post,
      fec_post,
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
        valor: reg_estud_post,
        info3: "Centro de Estudio:",
        info4: instsup_post,
      },
      {
        campo: "Facultad:",
        valor: fac_inst_post,
        info3: "Carrera:",
        info4: carr_post,
      },
      {
        campo: "Tipo de centro:",
        valor: tipinst_post,
        info3: "Tipo de carrera:",
        info4: tipcarr_post,
      },
      {
        campo: "Departamento:",
        valor: depainst_post,
        info3: "Provincia:",
        info4: provinst_post,
      },
      {
        campo: "Localidad:",
        valor: locainst_post,
        info3: "Dirección (Zona/Calle/N°):",
        info4: dirinst_post,
      },
      {
        campo: "Semestres de la carrera:",
        valor: totsemanio_post,
        info3: "Semestre ingreso:",
        info4: semanioing_post,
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
        valor: nom_pad_post,
        info3: "CI:",
        info4: ci_pad_post,
      },
      {
        campo: "Teléfono/Celular:",
        valor: tel_pad_post,
        info3: "Ciudad proced.:",
        info4: ciu_pad_post,
      },
      {
        campo: "Provincia:",
        valor: prov_pad_post,
        info3: "Localidad:",
        info4: loc_pad_post,
      },
      {
        campo: "Ocupación actual(explique brevemente):",
        valor: ocu_pad_post,
        info3: "",
        info4: "",
      },
      {
        campo: "Apellido(s) y nombre(s) de la madre:",
        valor: nom_mad_post,
        info3: "CI:",
        info4: ci_mad_post,
      },
      {
        campo: "Teléfono/Celular:",
        valor: tel_mad_post,
        info3: "Ciudad proced.:",
        info4: ciu_mad_post,
      },
      {
        campo: "Provincia:",
        valor: prov_mad_post,
        info3: "Localidad:",
        info4: loc_mad_post,
      },
      {
        campo: "Ocupación actual(explique brevemente):",
        valor: ocu_mad_post,
        info3: "",
        info4: "",
      },
    ];

    const datosBeca = [
      {
        campo: "Si/No:",
        valor: bec_sino_post,
        info3: "Tipo de beca:",
        info4: tipo_bec_post,
      },
      { campo: "Lugar:", valor: lug_bec_post, info3: "", info4: "" },
    ];

    // ==============================
    // Agregar secciones en orden
    // ==============================
    addSection(" 1.- Datos Personales", datosPersonales);
    addSection(" 2.- Datos Centro de Estudios", datosCentroEstudios);
    addSection(" 3.- Datos Padres", datosPadres);
    addSection(" 4.- Obtuvo Alguna Beca Anteriormente", datosBeca);

    // Puedes seguir agregando más secciones aquí

    // --- Aquí agregamos las preguntas y respuestas ---
    const startY = ensureSpace(doc, 20); // calcular donde empezar después de la última sección
    const preguntasRespuestas = [
      {
        pregunta:
          "5.- ¿Por qué solicita usted la Beca a la Fundación Quakera para la Educación en Bolivia? (Detallar)",
        respuesta: "R: " + preg_cinco_post,
      },
      {
        pregunta: "6.- ¿Quién cubre sus gastos de estudio, actualmente?",
        respuesta: "R: " + preg_seis_post,
      },
      {
        pregunta:
          "7.- ¿Cuáles son tus gastos específicos que tú no puedes cubrir en tu estudio?",
        respuesta: "R: " + preg_siete_post,
      },
      {
        pregunta:
          "8.- ¿Cuál es tu presupuesto mensual de gastos en tu estudio? Detallar los gastos",
        respuesta: "R: " + preg_ocho_post,
      },
      {
        pregunta:
          "9.- ¿Cuáles serían sus obligaciones en caso de ser aceptado como Becario/a de esta Institución?",
        respuesta: "R: " + preg_nueve_post,
      },
      {
        pregunta:
          "10.-  En Bolivian Quaker Education BQE-Bo, sostenido mediante sus valores, creemos que todos podemos apoyar al prójimo para ayudar a otros que también necesitan vivir bien. Se usted recibe ayuda de esta Institución. ¿Qué piensas hacer cuando ya seas profesional y estés trabajando para ayudar a otros necesitados, a cambio de la ayuda que podías recibir de BQE-Bo?",
        respuesta: "R: " + preg_diez_post,
      },
      {
        pregunta: "Lugar y fecha de postulación:",
        respuesta: lug_post + ", " + fec_post,
      },
      // Agrega más preguntas si quieres
    ];

    addQuestionsAndAnswers(doc, startY, preguntasRespuestas);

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
  const imageUrl = usuarioSeleccionado.imagen_post
    ? `data:image/png;base64,${usuarioSeleccionado.imagen_post}` // Si hay datos en usuarioSeleccionado.foto, úsalos como Base64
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
                <span onClick={() => handleSortingChange("carr_post")}>
                  Carrera
                  {sortField === "carr_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "carr_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("instsup_post")}>
                  N. Institución
                  {sortField === "instsup_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "instsup_post" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("dirinst_post")}>
                  D. Institución
                  {sortField === "dirinst_post" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "dirinst_post" && order === "desc" ? (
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
                <td>{Usuario.carr_post}</td>
                <td>{Usuario.instsup_post}</td>
                <td>{Usuario.dirinst_post}</td>
                <td>{Usuario.ci_bec_post}</td>
                <td>
                  <Button
                    color="primary"
                    onClick={() => seleccionarUsuario(Usuario, "Perfil")}
                  >
                    Ver Datos
                  </Button>{" "}
                  {"  "}
                  {/* <Button
                    color="warning"
                    onClick={() => seleccionarUsuario(Usuario, "Editar")}
                  >
                    Editar
                  </Button>{" "} */}
                  {"  "}
                  {/* <Button
                    color="danger"
                    onClick={() => seleccionarUsuario(Usuario, "Eliminar")}
                  >
                    Eliminar
                  </Button> */}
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
                    {usuarioSeleccionado.ci_bec_post}
                    <br />
                    <strong>Nombre Institución:</strong>{" "}
                    {usuarioSeleccionado.instsup_post}
                    <br />
                    <strong>Dirección Institución:</strong>{" "}
                    {usuarioSeleccionado.dirinst_post}
                    <br />
                    <strong>Ciudad Institución:</strong>{" "}
                    {usuarioSeleccionado.depainst_post}
                    <br />
                    <strong>Carrera:</strong> {usuarioSeleccionado.carr_post}
                    <br />
                    <strong>Tipo Institución:</strong>{" "}
                    {usuarioSeleccionado.tipinst_post}
                    <br />
                    <strong>Nombre Padre:</strong>{" "}
                    {usuarioSeleccionado.nom_pad_post}
                    <br />
                    <strong>Celular Padre:</strong>{" "}
                    {usuarioSeleccionado.tel_pad_post}
                    <br />
                    <strong>Nombre Madre:</strong>{" "}
                    {usuarioSeleccionado.nom_mad_post}
                    <br />
                    <strong>Celular Madre:</strong>{" "}
                    {usuarioSeleccionado.tel_mad_post}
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
          <ModalHeader className="header_mo">Eliminar Postulante</ModalHeader>
          <ModalBody>
            ¿Estás seguro que deseas eliminar el Postulante{" "}
            {usuarioSeleccionado &&
              usuarioSeleccionado.nombre_post +
                " " +
                usuarioSeleccionado.apellido_post}
            ?
          </ModalBody>
          <ModalFooter>
            <Button
              color="success"
              size="lg"
              onClick={() => peticionDelete(usuarioSeleccionado.id)}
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
