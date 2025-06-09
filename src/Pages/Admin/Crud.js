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
import axios from "axios";
import "../Bec/bec.scss";
import jsPDF from "jspdf";
import logos from "../../components/img/base/111.png";
import logos2 from "../../Pages/Admin/documentos/convocatoria/logo.jpeg";
import DefaultProfileImage from "../../components/img/base/Default.png"; // <-- Importa la imagen
import Swal from "sweetalert2";

function ListUser() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalInsertar, setModalInsertar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState({
    id: "",
    id_bec: "",
    estado: "",
    nombre: "",
    apellido: "",
    email: "",
    anio_ing_bqef: "",
    contrasena_lit: "",
    celular: "",
    carr_sup_bec: "",
    inst_sup_bec: "",
    ciu_sup_bec: "",
    dir_bec: "",
    nom_pad_bec: "",
    nom_mad_bec: "",
    anio_sup_bec: "",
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
    anio_ing_bqef: { regex: /^\d{4,4}$/, isValid: true },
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
    anio_ing_bqef: true,
    email: false,
    celular: true,
    contrasena_lit: true,
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsuarioSeleccionado((prevState) => ({ ...prevState, [name]: value }));

    if (validation[name]) {
      const isValidValue = validation[name].regex.test(value);
      setIsValid((prevState) => ({ ...prevState, [name]: isValidValue }));
    } else {
      // Puedes decidir qué hacer si validation[name] no existe
      // Por ejemplo, marcar como válido o inválido, o simplemente ignorar
      setIsValid((prevState) => ({ ...prevState, [name]: true }));
    }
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
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(baseUrl);
      // console.log("Datos recibidos:", res.data);
      // console.log(res.data);
      setData(res.data);
      setTablaUsuarios(res.data);
    } catch (error) {
      console.error(error);
      setError("Error al cargar los datos");
    } finally {
      setLoading(false);
    }
  }

  /////Crear Usuario becario
  async function peticionPost(e) {
    e.preventDefault();
    let fd = new FormData();
    fd.append("nombre", usuarioSeleccionado.nombre);
    fd.append("apellido", usuarioSeleccionado.apellido);
    fd.append("id_bec", usuarioSeleccionado.id_bec);
    fd.append("anio_ing_bqef", usuarioSeleccionado.anio_ing_bqef);
    fd.append("estado", usuarioSeleccionado.estado);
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
    const usuarioText = "Usuario: Administrador Sistema";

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
        inst_sup_bec: iteb.inst_sup_bec,
        carr_sup_bec: iteb.carr_sup_bec,
        anio_sup_bec: iteb.anio_sup_bec,
        celular: iteb.celular,
        ciu_sup_bec: iteb.ciu_sup_bec,
        dir_bec: iteb.dir_bec,
        nom_pad_bec: iteb.nom_pad_bec,
        nom_mad_bec: iteb.nom_mad_bec,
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
      { header: "Institución", dataKey: "inst_sup_bec" },
      { header: "Carrera", dataKey: "carr_sup_bec" },
      { header: "Año", dataKey: "anio_sup_bec" },
      { header: "Telf/Cel", dataKey: "celular" },
      { header: "Ciudad", dataKey: "ciu_sup_bec" },
      { header: "Dirección", dataKey: "dir_bec" },
      { header: "Nombre Padre", dataKey: "nom_pad_bec" },
      { header: "Nombre Madre", dataKey: "nom_mad_bec" },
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
  ////Generar horarios becarios
  const generateUserProfilePDF = () => {
    const doc = new jsPDF("portrait"); // Orientación vertical para un perfil de usuario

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
    const subtitle = "Reporte Horarios Becarios";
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

    // --- Fin del Encabezado ---

    // --- Datos Personales ---
    let currentY = 40; // Posición Y inicial para los datos personales
    const margin = 10; // Margen izquierdo para los datos personales
    const pageHeight = doc.internal.pageSize.height;
    const footerHeight = 15; // Altura estimada para el pie de página (número de página)
    const availableHeight = pageHeight - footerHeight; // Altura disponible para contenido

    // --- Horario Escolar de Todos los Usuarios ---
    // Iterar sobre cada usuario en el array 'data'
    data.forEach((usuario, index) => {
      // Calcular la altura estimada necesaria para el contenido de este usuario (título + tabla)
      // Esto es una estimación, ya que la altura de la tabla depende del contenido.
      // Puedes ajustar este valor si es necesario.
      const estimatedHeightForUser =
        15 +
        (usuario.horario_semestre ? 5 : 0) +
        (usuario.horario_semestre ? 5 : 0) +
        10; // Título + Semestre/Año + espacio + espacio para la tabla

      // Verificar si el próximo usuario no cabe en la página actual
      if (currentY + estimatedHeightForUser > availableHeight && index > 0) {
        doc.addPage();
        currentY = 10; // Reiniciar la posición Y en la nueva página
      }

      // Añadir un título para cada usuario
      doc.setFont("helvetica", "bold");
      doc.text(
        `Horario de ${usuario.nombre} ${usuario.apellido}`,
        margin,
        currentY
      );
      currentY += 5; // Espacio después del nombre del usuario

      if (usuario.horario_semestre) {
        doc.text(`Semestre/Año: ${usuario.horario_semestre}`, margin, currentY);
        currentY += 5; // Espacio después del semestre
      } else {
        currentY += 5; // Espacio para mantener consistencia incluso si no hay semestre
      }

      const horarioColumns = [
        { header: "Día", dataKey: "dia" },
        { header: "Hora", dataKey: "hora" },
        { header: "Materia", dataKey: "materia" },
      ];

      // Preparar los datos del horario para este usuario
      const horarioUsuario = [];

      // Función auxiliar para verificar si un valor de materia es válido
      const isValidMateria = (materia) => {
        return (
          materia &&
          typeof materia === "string" &&
          materia.toLowerCase() !== "null"
        );
      };

      // Aquí necesitas construir el array 'horarioUsuario' a partir de los campos del usuario
      if (isValidMateria(usuario.mat_a1)) {
        horarioUsuario.push({
          dia: usuario.dias_a1,
          hora: usuario.hor_a1,
          materia: usuario.mat_a1,
        });
      }
      if (isValidMateria(usuario.mat_b1)) {
        horarioUsuario.push({
          dia: usuario.dias_b1,
          hora: usuario.hor_b1,
          materia: usuario.mat_b1,
        });
      }
      if (isValidMateria(usuario.mat_c1)) {
        horarioUsuario.push({
          dia: usuario.dias_c1,
          hora: usuario.hor_c1,
          materia: usuario.mat_c1,
        });
      }
      if (isValidMateria(usuario.mat_d1)) {
        horarioUsuario.push({
          dia: usuario.dias_d1,
          hora: usuario.hor_d1,
          materia: usuario.mat_d1,
        });
      }
      if (isValidMateria(usuario.mat_e1)) {
        horarioUsuario.push({
          dia: usuario.dias_e1,
          hora: usuario.hor_e1,
          materia: usuario.mat_e1,
        });
      }
      if (isValidMateria(usuario.mat_f1)) {
        horarioUsuario.push({
          dia: usuario.dias_f1,
          hora: usuario.hor_f1,
          materia: usuario.mat_f1,
        });
      }
      if (isValidMateria(usuario.mat_g1)) {
        horarioUsuario.push({
          dia: usuario.dias_g1,
          hora: usuario.hor_g1,
          materia: usuario.mat_g1,
        });
      }
      // ... repite para los demás días (dias_b1, hor_b1, mat_b1, etc.)

      if (horarioUsuario.length > 0) {
        // Solo genera la tabla si hay datos de horario
        doc.autoTable(horarioColumns, horarioUsuario, {
          startY: currentY,
          margin: { left: margin, right: 10 }, // Margen izquierdo y derecho
          bodyStyles: { fontSize: 9 },
          headStyles: { fontSize: 10, fillColor: [10, 49, 67] },
          // Puedes ajustar el ancho de las columnas si es necesario
          // Agrega esta opción para manejar saltos de página dentro de la tabla
          didDrawPage: (data) => {
            // Esto se ejecuta después de dibujar cada página de la tabla
            // Puedes usarlo para agregar encabezados o pies de página si es necesario
            // Por ahora, no necesitamos hacer nada aquí para el salto de página principal
          },
        });

        currentY = doc.autoTable.previous.finalY + 10; // Espacio después de la tabla de cada usuario
      } else {
        // Si no hay datos de horario para este usuario, simplemente deja un espacio
        currentY += 10;
      }
    });

    // Después de iterar sobre todos los usuarios, 'currentY' tendrá la posición final
    // donde puedes continuar agregando más contenido si es necesario.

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
      id_bec,
      estado,
      nombre,
      apellido,
      email,
      anio_ing_bqef,
      contrasena_lit,
      celular,
      carr_sup_bec,
      inst_sup_bec,
      ciu_sup_bec,
      dir_bec,
      nom_pad_bec,
      nom_mad_bec,
      anio_sup_bec,
    } = usuario;

    const datosPersonales = [
      {
        campo: "Apellido(s):",
        valor: `${apellido}`,
        info3: "Nombre(s):",
        info4: `${nombre}`,
      },
      { campo: "CI:", valor: "", info3: "", info4: "" },
    ];

    const datosCentroEstudios = [
      {
        campo: "N° Registro Estudiante:",
        valor: "",
        info3: "Centro de Estudio:",
        info4: inst_sup_bec,
      },
      {
        campo: "Facultad:",
        valor: "",
        info3: "Carrera:",
        info4: carr_sup_bec,
      },
      {
        campo: "Tipo de centro:",
        valor: "",
        info3: "Tipo de carrera:",
        info4: "",
      },
      {
        campo: "Departamento:",
        valor: ciu_sup_bec,
        info3: "Provincia:",
        info4: "",
      },
      {
        campo: "Localidad:",
        valor: "",
        info3: "Dirección (Zona/Calle/N°):",
        info4: dir_bec,
      },
      {
        campo: "Semestres de la carrera:",
        valor: "",
        info3: "Semestre ingreso:",
        info4: "",
      },
      {
        campo: "Último semestre vencido:",
        valor: "",
        info3: "",
        info4: "",
      },
    ];

    const datosPadres = [
      {
        campo: "Apellido(s) y nombre(s) del padre:",
        valor: nom_pad_bec,
        info3: "CI:",
        info4: "",
      },
      {
        campo: "Teléfono/Celular:",
        valor: "",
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
        valor: "",
        info3: "",
        info4: "",
      },
      {
        campo: "Apellido(s) y nombre(s) de la madre:",
        valor: nom_mad_bec,
        info3: "CI:",
        info4: "",
      },
      {
        campo: "Teléfono/Celular:",
        valor: "",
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
        valor: "",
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

    // --- Aquí agregamos las preguntas y respuestas ---
    const startY = ensureSpace(doc, 20); // calcular donde empezar después de la última sección
    const preguntasRespuestas = [
      {
        pregunta:
          "5.- ¿Por qué solicita usted la Beca a la Fundación Quakera para la Educación en Bolivia? (Detallar)",
        respuesta: "R: " + "",
      },
      {
        pregunta: "6.- ¿Quién cubre sus gastos de estudio, actualmente?",
        respuesta: "R: " + "",
      },
      {
        pregunta:
          "7.- ¿Cuáles son tus gastos específicos que tú no puedes cubrir en tu estudio?",
        respuesta: "R: " + "",
      },
      {
        pregunta:
          "8.- ¿Cuál es tu presupuesto mensual de gastos en tu estudio? Detallar los gastos",
        respuesta: "R: " + "",
      },
      {
        pregunta:
          "9.- ¿Cuáles serían sus obligaciones en caso de ser aceptado como Becario/a de esta Institución?",
        respuesta: "R: " + "",
      },
      {
        pregunta:
          "10.-  En Bolivian Quaker Education BQE-Bo, sostenido mediante sus valores, creemos que todos podemos apoyar al prójimo para ayudar a otros que también necesitan vivir bien. Se usted recibe ayuda de esta Institución. ¿Qué piensas hacer cuando ya seas profesional y estés trabajando para ayudar a otros necesitados, a cambio de la ayuda que podías recibir de BQE-Bo?",
        respuesta: "R: " + "",
      },
      {
        pregunta: "Lugar y fecha de postulación:",
        respuesta: "" + ", " + "",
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
          <Button color="secondary" size="lg" onClick={generateUserProfilePDF}>
            <FaIcons.FaFileDownload /> Horarios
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
                    {usuarioSeleccionado.nombre} {usuarioSeleccionado.apellido}
                    <br />
                    <strong>Correo:</strong> {usuarioSeleccionado.email}
                    <br />
                    <strong>Institución:</strong>{" "}
                    {usuarioSeleccionado.inst_sup_bec}
                    <br />
                    <strong>Carrera:</strong> {usuarioSeleccionado.carr_sup_bec}
                    <br />
                    <strong>Año:</strong> {usuarioSeleccionado.horario_anio}
                    <br />
                    <strong>Semestre:</strong>{" "}
                    {usuarioSeleccionado.horario_semestre}
                    <br />
                    <strong>Teléfono/Celular:</strong>{" "}
                    {usuarioSeleccionado.celular}
                    <br />
                    <strong>Ciudad:</strong> {usuarioSeleccionado.ciu_sup_bec}
                    <br />
                    <strong>Dirección:</strong> {usuarioSeleccionado.dir_bec}
                    <br />
                    <strong>Nombre del Padre:</strong>{" "}
                    {usuarioSeleccionado.nom_pad_bec}
                    <br />
                    <strong>Nombre de la Madre:</strong>{" "}
                    {usuarioSeleccionado.nom_mad_bec}
                  </h5>
                </Col>
              </Row>
              <Row>
                <Col md="12">
                  {/* Horario Escolar en una Tabla */}
                  <Table className="frm" responsive="sm" id="tabl">
                    <thead id="stahead">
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
                />
                {!isValid.id_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
              <FormGroup>
                <Label>Año Ingreso BQEF: </Label>
                <Input
                  type="number"
                  className="form-control"
                  name="anio_ing_bqef"
                  value={usuarioSeleccionado.anio_ing_bqef}
                  onChange={handleChange}
                />
                {!isValid.anio_ing_bqef && (
                  <span style={{ color: "red" }}>Formato no válido</span>
                )}
              </FormGroup>
              <FormGroup>
                <Label>Estado Cuenta: </Label>
                <Input
                  type="select"
                  className="form-control"
                  name="estado"
                  value={usuarioSeleccionado.estado}
                  onChange={handleChange}
                >
                  <option value="">Seleccionar</option>{" "}
                  {/* Opción por defecto */}
                  <option value="activo">Activo</option>
                  <option value="bloqueado">Bloqueado</option>
                </Input>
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
                  type="number"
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
