import React, { useEffect, useState, useMemo } from "react";
import "../Bec/bec.scss";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import logos from "../../components/img/base/111.png";
import {
  Button,
  Card,
  CardBody,
  CardTitle,
  CardText,
  CardSubtitle,
  CardGroup,
  Row,
  Col,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Table,
  Input,
  Alert,
} from "reactstrap";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  BarElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

import { Bar, Doughnut, Line } from "react-chartjs-2";
import axios from "axios";
import * as FaIcons from "react-icons/fa";
import { Link } from "react-router-dom";

// Colores definidos fuera del componente
const coloresPorAnio = [
  "rgba(255, 99, 132, 0.8)", // Rojo
  "rgba(54, 162, 235, 0.8)", // Azul
  "rgba(255, 206, 86, 0.8)", // Amarillo
  "rgba(75, 192, 192, 0.8)", // Verde
  "rgba(153, 102, 255, 0.8)", // Morado
  "rgba(255, 159, 64, 0.8)", // Naranja
  // Agrega más si es necesario
];
const calcularTasaYPrediccion = (
  anios,
  aniosB,
  setTasaPromedio,
  setPrediccion,
  setGraficoTasas,
  setGraficoValores
) => {
  const tasas = [];

  // Añadimos una tasa de 0 para el primer año
  tasas.push(0);

  // Calcula tasas año a año desde el segundo
  for (let i = 1; i < aniosB.length; i++) {
    const valorAnterior = aniosB[i - 1];
    const valorActual = aniosB[i];
    if (valorAnterior !== 0) {
      const tasa = (valorActual - valorAnterior) / valorAnterior;
      tasas.push(tasa);
    } else {
      tasas.push(0);
    }
  }

  // Promedio de tasas excluyendo la primera si quieres
  const tasasSinPrimero = tasas.slice(1);
  const tasaProm =
    tasasSinPrimero.reduce((acc, t) => acc + t, 0) / tasasSinPrimero.length;
  setTasaPromedio(tasaProm);

  // Predicción para el siguiente año
  const ultimoValor = aniosB[aniosB.length - 1];
  const predValor = ultimoValor * (1 + tasaProm);
  setPrediccion(predValor);

  // Datos para gráfico de tasas (porcentaje)
  const tasasPorAño = anios.map((anio, index) => ({
    anio,
    tasa: tasas[index],
  }));

  // Datos para el gráfico de valores incluyendo predicción
  const aniosConPrediccion = [
    ...anios,
    (parseInt(anios[anios.length - 1]) + 1).toString(),
  ];
  const valoresConPrediccion = [...aniosB, predValor];

  // Configuración del gráfico de tasas
  setGraficoTasas({
    labels: anios, // Incluye el primer año
    datasets: [
      {
        label: "Tasa de crecimiento (%)",
        data: tasasPorAño.map((item) => (item.tasa * 100).toFixed(2)),
        backgroundColor: "rgba(123, 125, 179, 0.7)",
        borderColor: "rgba(49, 51, 124, 0.7)",
        borderWidth: 3,
        hoverBackgroundColor: "rgba(123, 125, 179, 0.7)",
        hoverBorderColor: "rgba(49, 51, 124, 0.7)",
        fill: false,
      },
    ],
  });

  // Configuración del gráfico de valores
  setGraficoValores({
    labels: aniosConPrediccion,
    datasets: [
      {
        label: "Conteo de usuarios",
        data: valoresConPrediccion,
        backgroundColor: "rgba(185, 226, 194, 0.7)",
        borderColor: "rgba(29, 116, 48, 0.7)",
        borderWidth: 3,
        hoverBackgroundColor: "rgba(185, 226, 194, 0.7)",
        hoverBorderColor: "rgba(29, 116, 48, 0.7)",
        fill: false,
      },
    ],
  });
};

const Administrador = () => {
  // Estado
  const [dataRes, setDataRes] = useState([]);
  const [dataRes2, setDataRes2] = useState([]);
  const [anios, setAnios] = useState([]);
  const [aniosB, setAniosB] = useState([]);
  const [ciudad, setCiudad] = useState([]);
  const [region, setRegion] = useState([]);
  const [pruLoData, setPruLoData] = useState([]);
  /////
  const [tasaPromedio, setTasaPromedio] = useState(null);
  const [prediccion, setPrediccion] = useState(null);
  const [graficoTasas, setGraficoTasas] = useState({});
  const [graficoValores, setGraficoValores] = useState({});

  // Función para obtener datos
  async function peticionResumenDatos() {
    try {
      const res = await axios.get("https://bqef-bo.com/api/A/apiDash.php");
      console.log("Datos recibidos:", res.data);
      setDataRes(res.data);

      // Informes responsables
      if (
        res.data.informes_responsables &&
        Array.isArray(res.data.informes_responsables)
      ) {
        setDataRes2(res.data.informes_responsables);
      } else {
        setDataRes2([]);
      }

      // Años y conteos
      if (res.data.anios && Array.isArray(res.data.anios)) {
        const aniosArray = res.data.anios.map((item) => item.anio_sup_bec);
        const conteoArray = res.data.anios.map((item) =>
          parseInt(item.conteo, 10)
        );
        setAnios(aniosArray);
        setAniosB(conteoArray);
      }

      // Ciudades y regiones
      if (res.data.ciudades && Array.isArray(res.data.ciudades)) {
        setCiudad(res.data.ciudades.map((item) => item.ciu_sup_bec));
        setRegion(res.data.ciudades.map((item) => parseInt(item.conteo, 10)));
      }

      // Datos pru_lo
      if (res.data.pru_lo && Array.isArray(res.data.pru_lo)) {
        setPruLoData(res.data.pru_lo);
      }
    } catch (error) {
      console.error("Error al obtener los datos:", error);
    }
  }

  // Ejecutar al cargar
  useEffect(() => {
    peticionResumenDatos();
  }, []);
  useEffect(() => {
    if (anios.length > 1 && aniosB.length === anios.length) {
      calcularTasaYPrediccion(
        anios,
        aniosB,
        setTasaPromedio,
        setPrediccion,
        setGraficoTasas,
        setGraficoValores
      );
    }
  }, [anios, aniosB]);
  ////GRAFICO BARRAS
  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    Title,
    Tooltip,
    ArcElement,
    LineElement,
    Tooltip,
    Legend
  );
  /////proyeccion opciones
  // Define las opciones fuera del estado o en un lugar adecuado
  const opcionesTasas = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Tasa de crecimiento anual (%)",
        font: {
          size: 24,
          weight: "bold",
        },
      },
    },
  };
  const opcionesValores = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Conteo de usuarios y predicción",
        font: {
          size: 24,
          weight: "bold",
        },
      },
    },
  };
  /////
  const data = {
    labels: anios,
    datasets: [
      {
        label: "Inscritos",
        backgroundColor: "rgba(49, 51, 124, 0.7)",
        borderColor: "rgb(49, 51, 124)",
        borderWidth: 3,
        hoverBackgroundColor: "rgba(49, 51, 124, 0.8)",
        hoverBorderColor: "rgba(49, 51, 124)",
        data: aniosB,
      },
    ],
  };
  const opciones = {
    maintainAspectRatio: false,
    responsive: true,
    ticks: {
      font: {
        size: 15,
        weight: "bold",
      },
    },
    plugins: {
      legend: {
        labels: {
          font: {
            size: 15,
            weight: "bold",
          },
        },
      },
    },
  };
  /////GRAFICO PIE
  const dataPie = {
    labels: ciudad,
    datasets: [
      {
        label: "# miembros",
        data: region,
        backgroundColor: [
          "rgba(217, 83, 79, 0.6)",
          "rgba(10, 49, 67, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
          "rgba(255, 159, 64, 0.6)",
        ],
        borderColor: [
          "rgba(217, 83, 79, 0.8)",
          "rgba(10, 49, 67, 0.8)",
          "rgba(255, 206, 86, 0.8)",
          "rgba(75, 192, 192, 0.8)",
          "rgba(153, 102, 255, 0.8)",
          "rgba(255, 159, 64, 0.8)",
        ],
        hoverBackgroundColor: [
          "rgba(217, 83, 79, 0.9)",
          "rgba(10, 49, 67, 0.9)",
          "rgba(255, 206, 86, 0.9)",
          "rgba(75, 192, 192, 0.9)",
          "rgba(153, 102, 255, 0.9)",
          "rgba(255, 159, 64, 0.9)",
        ],
        hoverBorderColor: [
          "rgba(217, 83, 79)",
          "rgba(10, 49, 67)",
          "rgba(255, 206, 86)",
          "rgba(75, 192, 192)",
          "rgba(153, 102, 255)",
          "rgba(255, 159, 64)",
        ],
        borderWidth: 3,
      },
    ],
  };
  const opcionesPie = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        labels: {
          font: {
            size: 15,
            weight: "bold",
          },
        },
      },
    },
  };
  ///dataFI
  const [modalVer, setModalVer] = useState(false);
  const abrirCerrarModalVer = () => {
    setModalVer(!modalVer);
  };
  ////
  const closeBtn = (
    <Button className="close" onClick={() => abrirCerrarModalVer()}>
      &times;
    </Button>
  );
  ////Modal REPORTE INFORMES
  const [modalVerInf, setModalVerInf] = useState(false);
  const abrirCerrarModalVerInf = () => {
    setModalVerInf(!modalVerInf);
  };
  const toggleI = () => setModalVerInf(!modalVerInf);
  const closeBtn3 = (
    <Button className="close" onClick={() => abrirCerrarModalVerInf()}>
      &times;
    </Button>
  );

  ////Modal Proyeccion
  const [modalProy, setModalProy] = useState(false);
  const abrirCerrarModalProy = () => {
    setModalProy(!modalProy);
  };
  ////Abrir modal proyeccion
  const [alertVisible, setAlertVisible] = useState(true);
  const onDismiss = () => setAlertVisible(false);
  const abrirCerrarModalProyec = () => {
    // Aquí va el código para abrir el modalProy
    setModalProy(!modalProy);
  };
  ////Modal REPORTE NOTAS
  const [modalVerNot, setModalVerNot] = useState(false);
  const abrirCerrarModalVerNot = () => {
    setModalVerNot(!modalVerNot);
  };
  const toggle = () => setModalVerNot(!modalVerNot);
  const closeBtn2 = (
    <Button className="close" onClick={() => abrirCerrarModalVerNot()}>
      &times;
    </Button>
  );
  ///GENERAR PDF INFORME
  const generatePDFI = () => {
    // Crear un nuevo documento PDF en orientación horizontal (landscape)
    const doc = new jsPDF("portrait");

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
    const subtitle = "Reporte Informes";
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

    const userData = [];

    // Recorrer dataF y dataFI para llenar tableData

    const fechaActual = new Date(dataRes.ultimo_fecha_ent.fecha);

    dataRes2.forEach((item, n1) => {
      const fechaDocumento = new Date(item.f_cargado);
      const fnull = new Date(0);

      let estado = "";
      let analisis = ""; // Nueva variable para el análisis

      if (fechaDocumento.toISOString() === fechaActual.toISOString()) {
        estado = "ENTREGADO";
        analisis = "Aprobado"; // Asignar texto correspondiente
      } else if (fechaDocumento > fechaActual) {
        estado = "RETRASO";
        analisis = "Advertencia"; // Asignar texto correspondiente
      } else if (fechaDocumento.toISOString() === fnull.toISOString()) {
        estado = "PENDIENTE";
        analisis = "Tomar en cuenta retiro"; // Asignar texto correspondiente
      } else {
        estado = "ENTREGADO";
        analisis = "Aprobado"; // Asignar texto correspondiente
      }

      // Agregar los datos a la tabla
      userData.push([
        n1 + 1,
        item.responsable,
        item.nom_doc,
        item.f_cargado,
        estado,
        analisis, // Agregar el análisis a la fila
      ]);
    });

    // Definir los encabezados de la tabla
    const headers = [
      "#",
      "Responsable",
      "Nombre del Documento",
      "Fecha Cargado",
      "Estado",
      "Análisis Sist.",
    ];

    // Agregar encabezados y datos a la tabla
    doc.autoTable({
      head: [headers],
      body: userData,
      didParseCell: (data) => {
        // Solo cambiar el fondo de la celda del estado
        if (data.column.index === 4) {
          // Verificar que estamos en la columna de estado
          const estado = data.cell.raw; // Obtener el valor de la celda
          if (estado === "ENTREGADO") {
            data.cell.styles.fillColor = [46, 139, 87]; // RGB para el color
            data.cell.styles.textColor = [255, 255, 255]; // Texto en blanco
          } else if (estado === "RETRASO") {
            data.cell.styles.fillColor = [219, 146, 46]; // RGB para el color
            data.cell.styles.textColor = [255, 255, 255]; // Texto en blanco
          } else if (estado === "PENDIENTE") {
            data.cell.styles.fillColor = [205, 92, 92]; // RGB para el color
            data.cell.styles.textColor = [255, 255, 255]; // Texto en blanco
          }
        }

        // Cambiar el color del texto en la columna de análisis
        if (data.column.index === 5) {
          // Verificar que estamos en la columna de análisis
          const analisis = data.cell.raw; // Obtener el valor de la celda
          if (analisis === "Aprobado") {
            data.cell.styles.textColor = [0, 128, 0];
          } else if (analisis === "Advertencia") {
            data.cell.styles.textColor = [219, 146, 46];
          } else if (analisis === "Tomar en cuenta retiro") {
            data.cell.styles.textColor = [255, 0, 0];
          }
        }
      },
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

  // Función para generar y abrir en una ventana el PDF
  const generatePDF = async () => {
    if (!selectedUser) {
      alert("Por favor, seleccione un usuario");
      return;
    }

    const doc = new jsPDF("portrait");

    // Agregar logo
    if (logos) {
      doc.addImage(logos, "PNG", 10, 10, 20, 10);
    }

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
    const subtitle = "Reporte Informes";
    const subtitleWidth = doc.getTextWidth(subtitle);
    const subtitleX = (doc.internal.pageSize.width - subtitleWidth) / 2; // Calcular posición X para centrar
    doc.text(subtitle, subtitleX, 30);

    // Fecha
    const fecha = new Date();
    const dia = fecha.getDate();
    const mes = fecha.getMonth() + 1;
    const año = fecha.getFullYear();
    doc.setFontSize(9);
    doc.text(`Fecha: ${dia}/${mes}/${año}`, 10, 25);

    // Usuario
    const usuario = uniqueUsers.find((u) => u.id_bec === selectedUser);
    if (!usuario) {
      alert("Usuario no encontrado");
      return;
    }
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

    // Datos del usuario
    let yPos = 40;

    // Datos de notas en formato tabla
    const usuarioNotas = filteredNotas.filter((n) => n.id_bec === selectedUser);
    const tableColumns = [
      { header: "N°", dataKey: "n" },
      { header: "Nombre Becario", dataKey: "nombre" },
      { header: "N. Académica", dataKey: "promedio_semestre" },
      { header: "Gestión", dataKey: "anio" },
      { header: "Semestre", dataKey: "semestre" },
      { header: "N. Evaluación", dataKey: "nota_eva" },
    ];

    // Filtrar las notas para eliminar valores null o vacíos
    const filasFiltradas = usuarioNotas.filter(
      (n) =>
        n.promedio_semestre != null &&
        n.promedio_semestre !== "" &&
        n.anio != null &&
        n.anio !== "" &&
        n.semestre != null &&
        n.semestre !== "" &&
        n.nota_eva != null &&
        n.nota_eva !== ""
    );

    // Crear los datos de fila para la tabla
    const tableRows = filasFiltradas.map((nota, index) => ({
      n: index + 1,
      nombre: nota.nombre + " " + nota.apellido,
      promedio_semestre: nota.promedio_semestre,
      anio: nota.anio,
      semestre: nota.semestre,
      nota_eva: nota.nota_eva,
    }));

    // Agregar la tabla en la posición actual
    // Puedes ajustar el margin y altura si quieres más espacio
    doc.autoTable({
      startY: yPos,
      head: [tableColumns.map((col) => col.header)],
      body: tableRows.map((row) => Object.values(row)),
      // theme: "grid",
      styles: { fontSize: 10 },
      headStyles: { fontSize: 9, fillColor: [10, 49, 67] },
    });

    // La posición después de la tabla
    const finalY = doc.lastAutoTable.finalY + 10; // un poco de margen

    // Capturar gráfico y agregarlo debajo de la tabla
    const chartElement = document.getElementById("chartContainer");
    if (chartElement) {
      const canvas = await html2canvas(chartElement);
      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 180;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      // Agregar título del gráfico
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Gráfico de Notas", 10, finalY);
      // Agregar imagen del gráfico debajo
      doc.addImage(imgData, "PNG", 10, finalY + 5, imgWidth, imgHeight);
    }

    // Número de páginas
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFontSize(9);
      doc.text(
        `Página ${i} de ${totalPages}`,
        10,
        doc.internal.pageSize.getHeight() - 10
      );
    }

    // Descargar o mostrar el PDF
    const pdfArrayBuffer = await doc.output("arraybuffer");
    const pdfBlob = new Blob([pdfArrayBuffer], { type: "application/pdf" });
    const url = URL.createObjectURL(pdfBlob);
    window.open(url, "_blank");
  };

  // Crear usuarios únicos
  const uniqueUsers = useMemo(() => {
    const seen = new Set();
    return (dataRes.notas || []).filter((item) => {
      if (item.id_bec && !seen.has(item.id_bec)) {
        seen.add(item.id_bec);
        return true;
      }
      return false;
    });
  }, [dataRes]);

  // Estado para usuario seleccionado
  const [selectedUser, setSelectedUser] = useState("");

  // Función para manejar selección
  const handleSelectUser = (e) => {
    setSelectedUser(e.target.value);
  };

  // Filtrar notas según usuario seleccionado
  const filteredNotas = React.useMemo(() => {
    if (!selectedUser) return [];
    return (dataRes.notas || []).filter((item) => item.id_bec === selectedUser);
  }, [dataRes, selectedUser]);

  const { labels, chartData, pointColors } = React.useMemo(() => {
    if (!selectedUser || filteredNotas.length === 0) {
      return { labels: [], chartData: [], pointColors: [] };
    }

    // Filtrar notas válidas
    const notasValidas = filteredNotas.filter(
      (nota) =>
        nota.promedio_semestre !== null &&
        nota.promedio_semestre !== undefined &&
        !isNaN(nota.promedio_semestre)
    );

    // Agrupar por año y semestre
    const agrupacionPorAnioSemestre = {};
    notasValidas.forEach((nota) => {
      const anio = nota.anio ?? "Sin año";
      const semestre = nota.semestre ?? "N/A"; // o puedes usar "Semestre 1", "Semestre 2" si tienes esa info
      const etiqueta = `${anio}(${semestre})`;
      // const etiqueta = `${anio} - Semestre ${semestre}`;
      if (!agrupacionPorAnioSemestre[etiqueta]) {
        agrupacionPorAnioSemestre[etiqueta] = [];
      }
      agrupacionPorAnioSemestre[etiqueta].push(nota.promedio_semestre);
    });

    // Ordenar las etiquetas si quieres un orden lógico
    const sortedEtiquetas = Object.keys(agrupacionPorAnioSemestre).sort(
      (a, b) => {
        // Puedes definir una lógica personalizada para ordenar, por ejemplo, por año
        const [anioA, semA] = a.split(" - ");
        const [anioB, semB] = b.split(" - ");
        // Ordenar por año numérico
        const anioNumA = parseInt(anioA) || 0;
        const anioNumB = parseInt(anioB) || 0;
        if (anioNumA !== anioNumB) {
          return anioNumA - anioNumB;
        }
        // Si los años son iguales, ordenar por semestre
        const semNumA = parseInt(semA) || 0;
        const semNumB = parseInt(semB) || 0;
        return semNumA - semNumB;
      }
    );

    const labelsArray = sortedEtiquetas;

    const dataArray = [];
    const colorArray = [];

    sortedEtiquetas.forEach((etiqueta, index) => {
      const notas = agrupacionPorAnioSemestre[etiqueta];
      notas.forEach((nota) => {
        dataArray.push(nota);
        const color = coloresPorAnio[index % coloresPorAnio.length];
        colorArray.push(color);
      });
    });

    return {
      labels: labelsArray,
      chartData: dataArray,
      pointColors: colorArray,
    };
  }, [filteredNotas, selectedUser]);

  // Configuración del gráfico
  const opcionesNotas = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Notas del Becario por Año",
        font: {
          size: 24, // tamaño de fuente grande
          weight: "bold", // opcional: hacer el título en negrita
        },
      },
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        beginAtZero: true,
      },
    },
  };

  const datosNotas = {
    labels: labels,
    datasets: [
      {
        label: "Notas",
        data: chartData,
        borderColor: "rgba(49, 51, 124, 0.5)",
        backgroundColor: "rgba(49, 51, 124, 0.2)",
        fill: false,
        pointBackgroundColor: pointColors,
        pointBorderColor: "rgba(49, 51, 124, 0.5)",
        pointBorderWidth: 1,
        pointRadius: 8, // Aumenta el tamaño de los puntos
        pointHoverRadius: 12, // Aumenta tamaño en hover
        pointHoverBackgroundColor: "rgba(49, 51, 124, 0.4)",
        pointHoverBorderColor: "rgba(49, 51, 124, 0.7)",
      },
    ],
  };
  return (
    <div id="main_content">
      <div className="tra">
        <CardGroup className="row g-3">
          {/* Primera tarjeta */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Card className="h-100" style={{ color: "black" }}>
              <div className="row g-0 h-100">
                {/* Contenido principal */}
                <div className="col-8 d-flex flex-column justify-content-between p-2">
                  <CardTitle tag="h5">Cuentas</CardTitle>
                  <CardSubtitle className="mb-2 text-muted" tag="h6">
                    Becarios
                  </CardSubtitle>
                  <CardText>
                    {Object.keys(dataRes).length > 0 &&
                    dataRes.total_usuarios !== undefined ? (
                      <b style={{ color: "rgb(33 33 185)" }}>
                        {dataRes.total_usuarios}
                      </b>
                    ) : (
                      <span>No hay datos disponibles</span>
                    )}
                  </CardText>
                  <CardText>
                    <Button
                      className="btn-success"
                      onClick={() => abrirCerrarModalVerNot()}
                    >
                      Ver
                    </Button>
                  </CardText>
                </div>
                <div className="icono-tarjeta">
                  <FaIcons.FaUserGraduate />
                </div>
              </div>
            </Card>
          </div>

          {/* Segunda tarjeta */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Card className="h-100" style={{ color: "black" }}>
              <div className="row g-0 h-100">
                <div className="col-8 d-flex flex-column justify-content-between p-2">
                  <CardTitle tag="h5">Cuentas</CardTitle>
                  <CardSubtitle className="mb-2 text-muted" tag="h6">
                    Personal
                  </CardSubtitle>
                  <CardText>
                    {Object.keys(dataRes).length > 0 &&
                    dataRes.total_personal !== undefined ? (
                      <b style={{ color: "rgb(33 33 185)" }}>
                        {dataRes.total_personal}
                      </b>
                    ) : (
                      <span>No hay datos disponibles</span>
                    )}
                  </CardText>
                  <CardText>
                    <Link
                      to="/Administrador/usuarios-adm"
                      className="btn btn-success"
                    >
                      Ver
                    </Link>
                  </CardText>
                </div>
                <div className="icono-tarjeta">
                  <FaIcons.FaUserTie />
                </div>
              </div>
            </Card>
          </div>
          {/* Tercera tarjeta */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Card className="h-100" style={{ color: "black" }}>
              <div className="row g-0 h-100">
                <div className="col-8 d-flex flex-column justify-content-between p-2">
                  <CardTitle tag="h5">Informes</CardTitle>
                  <CardSubtitle className="mb-2 text-muted" tag="h6">
                    Entregados
                  </CardSubtitle>
                  <CardText>
                    {Object.keys(dataRes).length > 0 &&
                    dataRes.total_informes !== undefined ? (
                      <b style={{ color: "rgb(33 33 185)" }}>
                        {dataRes.total_informes}
                      </b>
                    ) : (
                      <span>No hay datos disponibles</span>
                    )}
                  </CardText>
                  <CardText>
                    <Button
                      className="btn-success"
                      onClick={() => abrirCerrarModalVerInf()}
                    >
                      Ver
                    </Button>
                  </CardText>
                </div>
                <div className="icono-tarjeta">
                  <FaIcons.FaReadme />
                </div>
              </div>
            </Card>
          </div>

          {/* Cuarta tarjeta */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Card className="h-100" style={{ color: "black" }}>
              <div className="row g-0 h-100">
                <div className="col-8 d-flex flex-column justify-content-between p-2">
                  <CardTitle tag="h5">Fecha Entrega</CardTitle>
                  <CardSubtitle className="mb-2 text-muted" tag="h6">
                    Informes
                  </CardSubtitle>
                  <CardText>
                    {Object.keys(dataRes).length > 0 &&
                    dataRes.ultimo_fecha_ent &&
                    dataRes.ultimo_fecha_ent.fech_lit ? (
                      <b style={{ color: "rgb(33 33 185)" }}>
                        {dataRes.ultimo_fecha_ent.fech_lit}
                      </b>
                    ) : (
                      <span>No hay datos disponibles</span>
                    )}
                  </CardText>
                  <CardText>
                    <Button disabled className="btn-success">
                      Ver
                    </Button>
                  </CardText>
                </div>
                <div className="icono-tarjeta">
                  <FaIcons.FaRegCalendarCheck />
                </div>
              </div>
            </Card>
          </div>
        </CardGroup>
        {/* // */}
        <Row>
          <Col sm="4">
            <Card body>
              <CardTitle tag="h5">Histórico de registros:</CardTitle>
              <CardText
                className="text-center"
                style={{ color: "rgb(33 33 185)" }}
              >
                <b>Becarios</b>
              </CardText>
              <div style={{ width: "100%", height: "400px" }}>
                <Bar data={data} options={opciones} />
              </div>
            </Card>
          </Col>
          <Col sm="4">
            <Card body>
              <CardTitle tag="h5">Registro según región:</CardTitle>
              <CardText
                className="text-center"
                style={{ color: "rgb(33 33 185)" }}
              >
                <b>Becarios</b>
              </CardText>
              <div style={{ width: "100%", height: "400px" }}>
                <Doughnut data={dataPie} options={opcionesPie} />
              </div>
            </Card>
          </Col>
          <Col sm="4">
            <Card body>
              <CardTitle tag="h5">Actividades recientes:</CardTitle>
              <div className="table-responsive" style={{ height: "450px" }}>
                <Table id="tabl">
                  <thead id="stahead">
                    <tr className="text-center">
                      <th>#</th>
                      <th>Usuario</th>
                      <th>Detalle</th>
                      <th>Fecha</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pruLoData.length > 0 ? (
                      pruLoData.map((usr, nu) => (
                        <tr className="text-center" key={usr.id_l}>
                          <td>{nu + 1}</td>
                          <td>{usr.usr_mod}</td>
                          <td>{usr.detalle}</td>
                          <td>{usr.fechaA}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center">
                          No hay actividades recientes
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
      <Alert
        color="info"
        isOpen={alertVisible}
        toggle={onDismiss}
        style={{
          maxWidth: "80vw", // utiliza unidad relativa vw para ancho
          position: "absolute",
          top: "50%",
          right: "0%",
          transform: "translate(-50%, -50%)",
          animation: "slideIn 0.8s forwards",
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
          <FaIcons.FaChartLine />
          &nbsp; PROYECCIÓN &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </span>
      </Alert>
      {/* Modal VER */}
      <Modal isOpen={modalVer} size="xl">
        <ModalHeader className="header_m" close={closeBtn}>
          Reporte Entrega Informes
        </ModalHeader>
        <ModalBody>
          <Card>
            <CardBody className="p-0">
              <Row className="justify-content-center">
                <object
                  data={"https://bqef-bo.com/api/PDF/reporte_pdf_Informes.php"}
                  type="application/pdf"
                  width="400"
                  height="600"
                >
                  <div
                    style={{
                      position: "absolute",
                      width: "100%",
                      height: "100%",
                    }}
                  ></div>
                </object>
              </Row>
            </CardBody>
          </Card>
        </ModalBody>
      </Modal>

      {/* Modal VER REPORTE INFORMES*/}
      <Modal isOpen={modalVerInf} size="xl">
        <ModalHeader className="header_mo" toggle={toggleI} close={closeBtn3}>
          Estado Informes Entregados
        </ModalHeader>
        <div className="frm">
          <Button color="primary" size="lg" onClick={generatePDFI}>
            <FaIcons.FaFileDownload /> Reporte
          </Button>
        </div>
        <ModalBody>
          <Table id="tabl">
            <thead id="stahead">
              <tr className="text-center tra title-form">
                <th>N°</th>
                <th>Nombre Becario</th>
                <th>N. Documento</th>
                <th>Fecha E.</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {dataRes2.length > 0 ? (
                dataRes2.map((itemF, index) => {
                  const fechaActual = new Date(dataRes.ultimo_fecha_ent.fecha); // o la fecha que uses
                  const fechaDocumento = new Date(itemF.f_cargado);
                  const fnull = new Date(0);

                  let estado = "";
                  let color = "";

                  if (
                    fechaDocumento.toISOString() === fechaActual.toISOString()
                  ) {
                    estado = "ENTREGADO";
                    color = "#2E8B57";
                  } else if (fechaDocumento > fechaActual) {
                    estado = "RETRASO";
                    color = "#db922e";
                  } else if (
                    fechaDocumento.toISOString() === fnull.toISOString()
                  ) {
                    estado = "PENDIENTE";
                    color = "#CD5C5C";
                  } else {
                    estado = "ENTREGADO";
                    color = "#2E8B57";
                  }

                  return (
                    <tr className="text-center" key={itemF.id_fech}>
                      <td>{index + 1}</td>
                      <td>{itemF.responsable}</td>
                      <td>{itemF.nom_doc}</td>
                      <td>{itemF.f_cargado}</td>
                      <td
                        align="center"
                        style={{ color: "white", backgroundColor: color }}
                      >
                        {estado}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5">No hay datos para mostrar</td>
                </tr>
              )}
            </tbody>
          </Table>
        </ModalBody>
        <ModalFooter>
          <Button
            color="danger"
            size="lg"
            onClick={() => abrirCerrarModalVerInf()}
          >
            Cerrar
          </Button>
        </ModalFooter>
      </Modal>

      {/* Modal VER REPORTE CUENTAS BECARIOS*/}
      <Modal isOpen={modalVerNot} size="lg">
        <ModalHeader className="header_mo" toggle={toggle} close={closeBtn2}>
          Estado Académico Becarios
        </ModalHeader>
        <ModalBody>
          <Button color="primary" size="lg" onClick={generatePDF}>
            <FaIcons.FaFileDownload /> Reporte
          </Button>
          <hr></hr>
          <Input
            type="select"
            className="form-control"
            onChange={handleSelectUser}
            value={selectedUser}
          >
            <option value="">Seleccione becario</option>
            {uniqueUsers
              .sort((a, b) => (a.nombre ?? "").localeCompare(b.nombre ?? ""))
              .map((user, index) => (
                <option key={user.id_bec} value={user.id_bec}>
                  {index + 1}. {user.nombre} {user.apellido}
                </option>
              ))}
          </Input>
          <hr></hr>
          <Table id="tabl">
            <thead id="stahead">
              <tr className="text-center">
                <th>N°</th>
                <th>Nombre Becario</th>
                <th>N. Académica</th>
                <th>Gestión</th>
                <th>Semestre</th>
                <th>N. Evaluación</th>
              </tr>
            </thead>
            {/* Tabla con datos filtrados */}
            <tbody>
              {filteredNotas
                .filter((iteb) => iteb.semestre && iteb.semestre !== "null")
                .map((iteb, index) => (
                  <tr key={iteb.id_bec + index} className="text-center">
                    <td>{index + 1}</td>
                    <td>
                      {iteb.nombre} {iteb.apellido}
                    </td>
                    <td>{iteb.promedio_semestre ?? "N/A"}</td>
                    <td>{iteb.anio ?? "N/A"}</td>
                    <td>{iteb.semestre ?? "N/A"}</td>
                    <td>{iteb.nota_eva ?? "N/A"}</td>
                  </tr>
                ))}
            </tbody>
          </Table>
          <Card body>
            {/* Gráfico de línea */}
            <div id="chartContainer" style={{ width: "100%", height: "400px" }}>
              <Line data={datosNotas} options={opcionesNotas} />
            </div>
          </Card>
        </ModalBody>
      </Modal>

      {/* Modal proyección*/}
      <Modal isOpen={modalProy} size="lg">
        <ModalHeader className="header_mo">
          Proyección poblacional de becarios
        </ModalHeader>
        <ModalBody>
          <Card body>
            <CardText
              className="text-center"
              style={{ color: "rgb(33 33 185)" }}
            >
              {/* Gráfico de tasas de crecimiento */}
              <div
                id="chartContainer"
                style={{ width: "100%", height: "380px" }}
              >
                <Line data={graficoTasas} options={opcionesTasas} />
              </div>
              {/* Mostrar tasa promedio y predicción */}
              {tasaPromedio !== null && (
                <h5>
                  Tasa de crecimiento promedio:{" "}
                  {(tasaPromedio * 100).toFixed(2)}%
                </h5>
              )}
              {/* Gráfico de valores con predicción */}
              <div
                id="chartContainer"
                style={{ width: "100%", height: "380px" }}
              >
                <Line data={graficoValores} options={opcionesValores} />
              </div>
              {/* Mostrar tasa promedio y predicción */}
              {prediccion !== null && (
                <h5>
                  Predicción para el siguiente año: {prediccion.toFixed(0)}
                </h5>
              )}
            </CardText>
          </Card>
        </ModalBody>
        <ModalFooter>
          <Button
            color="danger"
            size="lg"
            onClick={() => abrirCerrarModalProy()}
          >
            Cerrar
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default Administrador;
