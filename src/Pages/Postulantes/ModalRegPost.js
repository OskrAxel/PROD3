import React, { useState } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  Col,
  FormGroup,
  Label,
  Input,
  Row,
  Button,
} from "reactstrap";
import axios from "axios";
import Swal from "sweetalert2";
// import RegPost from "./RegPost"; // Ajusta la ruta si es necesario

const ModalRegPost = ({ isOpen, toggle }) => {
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState({
    nombre: "",
    apellido: "",
    email: "",
    ci_bec_post: "",
    cel_bec_post: "",
  });
  const validation = {
    nombre: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    apellido: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    ci_bec_post: { regex: /^\d{6,12}$/, isValid: true },
    cel_bec_post: { regex: /^\d{8,8}$/, isValid: true },
    email: {
      regex:
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      isValid: false,
    },
  };
  const [isValid, setIsValid] = useState({
    nombre: true,
    apellido: true,
    email: false,
    cel_bec_post: true,
    ci_bec_post: true,
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsuarioSeleccionado((prevState) => ({ ...prevState, [name]: value }));

    const isValidValue = validation[name].regex.test(value);
    setIsValid((prevState) => ({ ...prevState, [name]: isValidValue }));
  };
  ////Añadir postulante
  const baseUrl = "https://bqef-bo.com/api/A/apiDash.php";
  /////Registrar postulante
  // const [dataAdm, setDataAdm] = useState({});
  async function peticionPost(e) {
    e.preventDefault();
    let fd = new FormData();
    fd.append("nombre", usuarioSeleccionado.nombre);
    fd.append("apellido", usuarioSeleccionado.apellido);
    fd.append("email", usuarioSeleccionado.email);
    fd.append("contrasena_lit", usuarioSeleccionado.contrasena_lit);
    fd.append("celular", usuarioSeleccionado.celular);
    fd.append("id_per", usuarioSeleccionado.id_per);

    // // Acceder directamente a la primera posición del array
    // if (Array.isArray(dataAdm) && dataAdm.length > 0 && dataAdm[0].id_adm) {
    //   const idAdm = dataAdm[0].id_adm;
    //   fd.append("usu_creacion", idAdm);
    // } else {
    //   console.error("No se encontró id_adm");
    //   return; // Detener envío si no hay id_adm
    // }

    try {
      // const res =
      await axios.post(`${baseUrl}?action=addPer`, fd);
      // console.log(res.data);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ha ocurrido un error al cargar los datos.",
        footer: `Código de error: ${error.response.status}`,
      });
    }
  }
  return (
    <Modal isOpen={isOpen} toggle={toggle} size="lg">
      <ModalHeader
        className="header_mo"
        style={{ position: "relative" }}
        toggle={toggle}
      >
        Postulación a la Beca
      </ModalHeader>
      <ModalBody>
        <Form className="frm">
          <Row>
            <Col md={6}>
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
            </Col>
            <Col md={6}>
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
            </Col>
          </Row>
          <Row>
            <Col md={4}>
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
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Carnet de Identidad: </Label>
                <Input
                  type="number"
                  className="form-control"
                  name="ci_bec_post"
                  value={usuarioSeleccionado.ci_bec_post}
                  onChange={handleChange}
                />{" "}
                {!isValid.ci_bec_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Celular: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="cel_bec_post"
                  value={usuarioSeleccionado.cel_bec_post}
                  onChange={handleChange}
                />
                {!isValid.cel_bec_post && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Button
            color="success"
            size="lg"
            onClick={(e) => peticionPost(e)}
            disabled={
              !isValid.nombre ||
              !isValid.apellido ||
              !isValid.id_per ||
              !isValid.email ||
              !isValid.celular ||
              !isValid.contrasena_lit
            }
          >
            Guardar
          </Button>
        </Form>
      </ModalBody>
    </Modal>
  );
};

export default ModalRegPost;
