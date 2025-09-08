import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Container,
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  Button,
  Table,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input,
  FormGroup,
  Label,
  ButtonGroup,
} from "reactstrap";

const RegComp = () => {
  const [modal, setModal] = useState(false);
  const [claseEditar, setClaseEditar] = useState(null);
  const [nuevaMateria, setNuevaMateria] = useState("");
  const [nuevoHora, setNuevoHora] = useState("");
  const [agregandoClase, setAgregandoClase] = useState(false);
  const [diaParaAgregar, setDiaParaAgregar] = useState("lunes");

  ///link api php
  const baseUrlB = "https://bqef-bo.com/api/B/apiBecario.php";

  // Estado para filtros
  const [anioSeleccionado, setAnioSeleccionado] = useState("1"); // ejemplo
  const [diaSeleccionado, setDiaSeleccionado] = useState("lunes"); // ejemplo

  // Estado para horario
  const [horario, setHorario] = useState([]);

  // useEffect para actualizar horario cuando cambian filtros
  useEffect(() => {
    // console.log("Filtros cambiados:", anioSeleccionado, diaSeleccionado);
    peticionGetHorario();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [anioSeleccionado, diaSeleccionado]);
  // Cargar datos desde API con axios
  const peticionGetHorario = async () => {
    try {
      const BecId = sessionStorage.getItem("iduser");
      const params = {
        id: BecId,
        anio: anioSeleccionado,
        dia: diaSeleccionado,
      };
      const res = await axios.get(`${baseUrlB}?action=getHorario`, { params });
      setHorario(res.data.InfoHorario || []);
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Error al obtener los datos del horario", "error");
    }
  };

  // Función para guardar en API
  //   const guardarHorario = (nuevoHorario) => {
  //     axios
  //       .post(`${baseUrlB}/saveHorario`, nuevoHorario)
  //       .then((res) => {
  //         if (res.data.success) {
  //           Swal.fire("Éxito", "Horario guardado correctamente", "success");
  //         } else {
  //           Swal.fire("Error", "No se pudo guardar el horario", "error");
  //         }
  //       })
  //       .catch(() => {
  //         Swal.fire("Error", "Error al guardar el horario", "error");
  //       });
  //   };
  const guardarHorario = async () => {
    // Aquí puedes validar o preparar los datos que quieres enviar
    const dataToSend = {
      // Asumiendo que quieres guardar toda la estructura del horario
      horario: horario,
    };

    try {
      const response = await axios.post(`${baseUrlB}/saveHorario`, dataToSend, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      // Puedes verificar la respuesta para confirmar éxito
      if (response.data && response.data.success) {
        Swal.fire("Éxito", "Horario guardado correctamente", "success");
      } else {
        Swal.fire("Error", "No se pudo guardar el horario", "error");
      }

      // Opcional: actualizar estado o realizar otras acciones
    } catch (error) {
      console.error("Error en peticionPostHorario:", error);
      Swal.fire("Error", "Error al guardar el horario", "error");
    }
  };

  // Cambiar año
  const handleAnioChange = (año) => {
    setAnioSeleccionado(año);
  };

  // Cambiar día
  const handleDiaChange = (dia) => {
    // console.log("Cambió día a:", dia);
    setDiaSeleccionado(dia);
  };

  // Editar clase
  const handleEditarClase = (clase, index) => {
    setClaseEditar({ ...clase, index });
    setNuevaMateria(clase.materia);
    setNuevoHora(clase.hora);
    setModal(true);
  };

  // Agregar clase
  const handleAgregarClase = () => {
    setAgregandoClase(true);
    setNuevaMateria("");
    setNuevoHora("");
    setDiaParaAgregar("lunes");
    setModal(true);
  };

  // Guardar cambios en clase editada
  const handleGuardarClase = () => {
    const nuevoHorario = { ...horario };
    nuevoHorario[anioSeleccionado][diaSeleccionado][claseEditar.index] = {
      hora: nuevoHora,
      materia: nuevaMateria,
    };
    setHorario(nuevoHorario);
    guardarHorario(nuevoHorario);
    Swal.fire("Actualizado", "Clase modificada correctamente", "success");
    setModal(false);
    setClaseEditar(null);
  };

  // Agregar nueva clase
  const handleGuardarNuevaClase = async () => {
    const idBec = sessionStorage.getItem("iduser");
    const data = {
      id_bec: idBec,
      anio: anioSeleccionado,
      dia: diaParaAgregar,
      hora: nuevoHora,
      materia: nuevaMateria,
    };

    try {
      const res = await axios.post(`${baseUrlB}?action=addClase`, data, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.data.success) {
        Swal.fire("Éxito", "Nueva clase agregada correctamente", "success");

        // Actualizar el horario local sin volver a hacer fetch
        const nuevoHorario = { ...horario };
        if (!nuevoHorario[anioSeleccionado])
          nuevoHorario[anioSeleccionado] = {};
        if (!nuevoHorario[anioSeleccionado][diaParaAgregar])
          nuevoHorario[anioSeleccionado][diaParaAgregar] = [];

        nuevoHorario[anioSeleccionado][diaParaAgregar].push({
          hora: nuevoHora,
          materia: nuevaMateria,
        });

        setHorario(nuevoHorario);
      } else {
        Swal.fire("Error", "No se pudo agregar la clase", "error");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Error en la solicitud", "error");
    }

    setModal(false);
    setAgregandoClase(false);
  };
  const añosEstudio = ["1", "2", "3", "4"];

  const DiasSemana = ["lunes", "martes", "miércoles", "jueves", "viernes"];
  return (
    <Container fluid className="p-3">
      {/* Selección de año */}
      <div className="mb-3">
        <h5>¿En qué año o semestre estás estudiando?</h5>
        <ButtonGroup>
          {añosEstudio.map((año) => (
            <Button
              key={año}
              color={anioSeleccionado === año ? "primary" : "secondary"}
              onClick={() => handleAnioChange(año)}
            >
              {`Año ${año}`}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      {/* Navegación por días */}
      <Navbar color="light" light expand="md" className="mb-3">
        <NavbarBrand>Horario</NavbarBrand>
        <Nav className="ml-auto" navbar>
          {DiasSemana.map((dia) => (
            <NavItem key={dia}>
              <NavLink
                href="#"
                active={diaSeleccionado === dia}
                onClick={() => handleDiaChange(dia)}
              >
                {dia.charAt(0).toUpperCase() + dia.slice(1)}
              </NavLink>
            </NavItem>
          ))}
        </Nav>
      </Navbar>

      {/* Tabla de clases */}
      <Table bordered striped>
        <thead>
          <tr>
            <th>Hora</th>
            <th>Materia</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {horario.length > 0 ? (
            horario.map((clase, index) => (
              <tr key={index}>
                <td>{clase.hora}</td>
                <td>{clase.materia}</td>
                <td>
                  <Button
                    color="warning"
                    size="sm"
                    onClick={() => handleEditarClase(clase, index)}
                  >
                    Editar
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3}>No hay clases en este horario</td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* Botón para agregar clase */}
      <Button color="success" onClick={handleAgregarClase} className="mt-2">
        Agregar Clase
      </Button>

      {/* Modal para editar o agregar clase */}
      <Modal isOpen={modal} toggle={() => setModal(false)}>
        <ModalHeader toggle={() => setModal(false)}>
          {agregandoClase ? "Agregar Nueva Clase" : "Editar Clase"}
        </ModalHeader>
        <ModalBody>
          {agregandoClase && (
            <FormGroup>
              <Label for="dia">Día</Label>
              <Input
                type="select"
                id="dia"
                value={diaParaAgregar}
                onChange={(e) => setDiaParaAgregar(e.target.value)}
              >
                {DiasSemana.map((dia) => (
                  <option key={dia} value={dia}>
                    {dia.charAt(0).toUpperCase() + dia.slice(1)}
                  </option>
                ))}
              </Input>
            </FormGroup>
          )}
          <FormGroup>
            <Label>Hora</Label>
            <Input
              type="text"
              value={nuevoHora}
              onChange={(e) => setNuevoHora(e.target.value)}
              placeholder="Ejemplo: 14:00 - 15:30"
            />
          </FormGroup>
          <FormGroup>
            <Label>Materia</Label>
            <Input
              type="text"
              value={nuevaMateria}
              onChange={(e) => setNuevaMateria(e.target.value)}
              placeholder="Nombre de la materia"
            />
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          {agregandoClase ? (
            <Button color="primary" onClick={handleGuardarNuevaClase}>
              Guardar
            </Button>
          ) : (
            <Button color="primary" onClick={handleGuardarClase}>
              Guardar Cambios
            </Button>
          )}
          <Button color="secondary" onClick={() => setModal(false)}>
            Cancelar
          </Button>
        </ModalFooter>
      </Modal>
    </Container>
  );
};

export default RegComp;
