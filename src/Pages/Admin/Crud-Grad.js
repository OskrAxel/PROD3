import React, { useState, useEffect } from "react";
import {
  Input,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Label,
  FormGroup,
  Form,
  Alert,
  Spinner,
} from "reactstrap";
import { Table, Button } from "reactstrap";
import * as FaIcons from "react-icons/fa";
import jsPDF from "jspdf";
import logos from "../../components/img/base/111.png";
import axios from "axios";
import "../Bec/bec.scss";
import Swal from "sweetalert2";

function ListUserGrad() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalInsertar, setModalInsertar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState({
    id: "",
    nombre: "",
    id_pat: "",
    pais: "",
    email: "",
    direccion: "",
    celular: "",
    institucion: "",
  });

  const [allData, setAllData] = useState([]); // Datos originales sin filtrar
  // Estado para búsqueda
  const [busqueda, setBusqueda] = useState("");

  // Estado para ordenamiento
  const [sortField, setSortField] = useState(null);
  const [order, setOrder] = useState("asc");
  // Definir un objeto de validación con patrones de expresiones regulares y estados de validación iniciales
  const validation = {
    nombre: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    id_pat: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    pais: { regex: /^[a-zA-Z\s]{1,10}$/, isValid: true },
    email: {
      regex:
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      isValid: false,
    },
    direccion: {
      regex:
        /^[a-zA-Z0-9\s.,-ñÑáéíóúÁÉÍÓÚüÜ#°ºª!@#$%&*()_+=[\]{};':"\\|,.<>?]{1,40}$/,
      isValid: true,
    },
    celular: { regex: /^\d{8,8}$/, isValid: true },
    institucion: { regex: /^[a-zA-Z\s]{1,30}$/, isValid: true },
  };

  const [isValid, setIsValid] = useState({
    nombre: true,
    id_pat: true,
    pais: true,
    email: false,
    direccion: true,
    celular: true,
    institucion: true,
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
  /////Listado becario graduado
  const baseUrl = "https://bqef-bo.com/api/A/apiDash.php";
  const UrlUpd = "https://bqef-bo.com/api/A/cruUPat.php";
  const [data, setData] = useState([]);
  const peticionGet = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(baseUrl);
      const receivedData =
        res.data.bec_graduados && Array.isArray(res.data.bec_graduados)
          ? res.data.bec_graduados
          : [];
      setAllData(receivedData);
      setData(receivedData);
    } catch (error) {
      console.error(error);
      setError("Error al cargar los datos");
    } finally {
      setLoading(false);
    }
  };
  /////Crear Usuario patrocinador
  async function peticionPost(e) {
    e.preventDefault();
    let fd = new FormData();
    fd.append("nombre", usuarioSeleccionado.nombre);
    fd.append("id_pat", usuarioSeleccionado.id_pat);
    fd.append("pais", usuarioSeleccionado.pais);
    fd.append("email", usuarioSeleccionado.email);
    fd.append("direccion", usuarioSeleccionado.direccion);
    fd.append("celular", usuarioSeleccionado.celular);
    fd.append("institucion", usuarioSeleccionado.institucion);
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
  /////Modificar Usuario patrocinador
  const peticionPut = async () => {
    var f = new FormData();
    f.append("nombre", usuarioSeleccionado.nombre);
    f.append("pais", usuarioSeleccionado.pais);
    f.append("email", usuarioSeleccionado.email);
    f.append("direccion", usuarioSeleccionado.direccion);
    f.append("celular", usuarioSeleccionado.celular);
    f.append("usu_modificacion", dataAdm.id_adm);
    f.append("institucion", usuarioSeleccionado.institucion);
    f.append("METHOD", "PUT");
    await axios
      .post(UrlUpd, f, { params: { id_pat: usuarioSeleccionado.id_pat } })
      .then((response) => {
        var dataNueva = [...data]; // Clonar el array si quieres mantener inmutabilidad
        dataNueva.forEach((Usuario) => {
          if (Usuario.id_pat === usuarioSeleccionado.id_pat) {
            Usuario.nombre = usuarioSeleccionado.nombre;
            Usuario.pais = usuarioSeleccionado.pais;
            Usuario.email = usuarioSeleccionado.email;
            Usuario.direccion = usuarioSeleccionado.direccion;
            Usuario.celular = usuarioSeleccionado.celular;
            Usuario.institucion = usuarioSeleccionado.institucion;
          }
        });
        setData(dataNueva);
        abrirCerrarModalEditar();
        mostrarAlertaU();
      })
      .catch((error) => {
        console.log(error);
      });
  };
  /////Eliminar Usuario patrocinador
  async function peticionDelete(id_pat) {
    const res = await axios.delete(`${baseUrl}?id_pat=${id_pat}`);
    abrirCerrarModalEliminar();
    peticionGet();
    mostrarAlertaD();
    console.log(res.data);
  }

  const seleccionarUsuario = (Usuario, caso) => {
    setUsuarioSeleccionado(Usuario);

    caso === "Editar" ? abrirCerrarModalEditar() : abrirCerrarModalEliminar();
  };

  useEffect(() => {
    peticionGet();
    peticionGetAdm();
  }, []);

  // Manejar cambio en barra de búsqueda
  const handleChangeB = (e) => {
    const valor = e.target.value;
    setBusqueda(valor);
    filtrar(valor);
  };

  // Filtrar datos
  const filtrar = (terminoBusqueda) => {
    const lowerCaseTerm = terminoBusqueda.toLowerCase();
    const resultadosBusqueda = allData.filter((elemento) => {
      const {
        email,
        tipcarr_sup_bec,
        anio_ing_bqef,
        anio_egre_bqef,
        igle_nac_bec,
        jmen_bec,
        celular,
        patro_bec,
      } = elemento;
      return (
        (email && email.toLowerCase().includes(lowerCaseTerm)) ||
        (tipcarr_sup_bec &&
          tipcarr_sup_bec.toLowerCase().includes(lowerCaseTerm)) ||
        (anio_ing_bqef &&
          anio_ing_bqef.toString().toLowerCase().includes(lowerCaseTerm)) ||
        (anio_egre_bqef &&
          anio_egre_bqef.toString().toLowerCase().includes(lowerCaseTerm)) ||
        (igle_nac_bec &&
          igle_nac_bec.toString().toLowerCase().includes(lowerCaseTerm)) ||
        (jmen_bec &&
          jmen_bec.toString().toLowerCase().includes(lowerCaseTerm)) ||
        (celular && celular.toString().toLowerCase().includes(lowerCaseTerm)) ||
        (patro_bec &&
          patro_bec.toString().toLowerCase().includes(lowerCaseTerm))
      );
    });
    setData(resultadosBusqueda);
  };

  // Ordenar datos
  const handleSortingChange = (accessor) => {
    const isSameField = accessor === sortField;
    const sortOrder = isSameField && order === "asc" ? "desc" : "asc";
    setSortField(accessor);
    setOrder(sortOrder);

    // Crear una copia de los datos antes de ordenar para no mutar el estado
    const sortedArray = [...data].sort((a, b) => {
      const aVal = a[accessor];
      const bVal = b[accessor];

      if (aVal == null) return 1; // Para manejar valores nulos o undefined
      if (bVal == null) return -1;

      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    setData(sortedArray);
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
      icon: "danger",
    });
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
    const doc = new jsPDF("landscope");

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
    const subtitle = "Reporte Datos Becarios Graduados";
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
        email: iteb.email,
        tipcarr_sup_bec: iteb.tipcarr_sup_bec,
        anio_ing_bqef: iteb.anio_ing_bqef,
        anio_egre_bqef: iteb.anio_egre_bqef,
        igle_nac_bec: iteb.igle_nac_bec,
        jmen_bec: iteb.jmen_bec,
        celular: iteb.celular,
        patro_bec: iteb.patro_bec,
      }))
      .sort((a, b) => a.anio_ing_bqef.localeCompare(b.anio_ing_bqef)) // Ordenar por nombre en orden alfabético ascendente
      .map((iteb, nb) => ({
        it: nb + 1, // Asignar el índice de forma ascendente después de ordenar
        ...iteb, // Desestructurar el resto de las propiedades
      }));

    // Definir las columnas de la tabla
    const columns = [
      { header: "N°", dataKey: "it" },
      { header: "Correo", dataKey: "email" },
      { header: "Tipo Carrera", dataKey: "tipcarr_sup_bec" },
      { header: "Año Ing.", dataKey: "anio_ing_bqef" },
      { header: "Año Egr.", dataKey: "anio_egre_bqef" },
      { header: "Iglesia", dataKey: "igle_nac_bec" },
      { header: "Junta Men.", dataKey: "jmen_bec" },
      { header: "Celular", dataKey: "celular" },
      { header: "Patrocinador", dataKey: "patro_bec" },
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
          <h2 className>Listado Becarios Graduados</h2>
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
        </div>
        <div className="frm containerInput">
          <Input
            className="form-control inputBuscar"
            size="lg"
            value={busqueda}
            placeholder="Búsqueda por Email, tipo carrera, etc..."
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
                <span onClick={() => handleSortingChange("tipcarr_sup_bec")}>
                  Tipo Carrera
                  {sortField === "tipcarr_sup_bec" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "tipcarr_sup_bec" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("anio_ing_bqef")}>
                  Año Ingreso
                  {sortField === "anio_ing_bqef" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "anio_ing_bqef" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("anio_egre_bqef")}>
                  Año Egreso
                  {sortField === "anio_egre_bqef" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "anio_egre_bqef" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("igle_nac_bec")}>
                  Iglesia
                  {sortField === "igle_nac_bec" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "igle_nac_bec" && order === "desc" ? (
                    <FaIcons.FaSortDown />
                  ) : (
                    <FaIcons.FaSort />
                  )}
                </span>
              </th>
              <th>
                <span onClick={() => handleSortingChange("jmen_bec")}>
                  Junta Mensual
                  {sortField === "jmen_bec" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "jmen_bec" && order === "desc" ? (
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
              <th>
                <span onClick={() => handleSortingChange("patro_bec")}>
                  Patrocinador
                  {sortField === "patro_bec" && order === "asc" ? (
                    <FaIcons.FaSortUp />
                  ) : sortField === "patro_bec" && order === "desc" ? (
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
                <td>{Usuario.email}</td>
                <td>{Usuario.tipcarr_sup_bec}</td>
                <td>{Usuario.anio_ing_bqef}</td>
                <td>{Usuario.anio_egre_bqef}</td>
                <td>{Usuario.igle_nac_bec}</td>
                <td>{Usuario.jmen_bec}</td>
                <td>{Usuario.celular}</td>
                <td>{Usuario.patro_bec}</td>
                <td>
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
        {/* Modal añadir usuario */}
        <Modal isOpen={modalInsertar}>
          <ModalHeader className="header_mo">Insertar Patrocinador</ModalHeader>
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
                <Label>Id Usuario: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="id_pat"
                  value={usuarioSeleccionado.id_pat}
                  onChange={handleChange}
                />
                {!isValid.id_pat && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
              <FormGroup>
                <Label>Pais: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="pais"
                  value={usuarioSeleccionado.pais}
                  onChange={handleChange}
                />
                {!isValid.pais && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 10 letras y espacios
                  </span>
                )}
              </FormGroup>
              <FormGroup>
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
              </FormGroup>
              <FormGroup>
                <Label>Direccion: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="direccion"
                  value={usuarioSeleccionado.direccion}
                  onChange={handleChange}
                />
                {!isValid.direccion && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 40 letras y espacios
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
              <FormGroup>
                <Label>Institucion: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="institucion"
                  value={usuarioSeleccionado.institucion}
                  onChange={handleChange}
                />
                {!isValid.institucion && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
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
                !isValid.id_pat ||
                !isValid.pais ||
                !isValid.email ||
                !isValid.direccion ||
                !isValid.celular ||
                !isValid.institucion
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
                <Label>pais: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="pais"
                  onChange={handleChange}
                  value={usuarioSeleccionado && usuarioSeleccionado.pais}
                />
                {!isValid.pais && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 10 letras y espacios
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
                <Label>Direccion: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="direccion"
                  onChange={handleChange}
                  value={usuarioSeleccionado && usuarioSeleccionado.direccion}
                />
                {!isValid.direccion && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 40 letras y espacios
                  </span>
                )}
              </FormGroup>
              <FormGroup>
                <Label>Celular: </Label>
                <br />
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
              <FormGroup>
                <Label>Institucion: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="institucion"
                  onChange={handleChange}
                  value={usuarioSeleccionado && usuarioSeleccionado.institucion}
                />
                {!isValid.institucion && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Form>
          </ModalBody>
          <ModalFooter>
            <Button color="success" size="lg" onClick={() => peticionPut()}>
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
          <ModalHeader className="header_mo">Eliminar Patrocinador</ModalHeader>
          <ModalBody>
            ¿Estás seguro que deseas eliminar el Patrocinador{" "}
            {usuarioSeleccionado && usuarioSeleccionado.nombre}?
          </ModalBody>
          <ModalFooter>
            <Button
              color="success"
              size="lg"
              onClick={() => peticionDelete(usuarioSeleccionado.id_pat)}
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

export default ListUserGrad;
