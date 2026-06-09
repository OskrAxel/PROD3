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
    nombre_post: "",
    apellido_post: "",
    email_post: "",
    ci_bec_post: "",
    cel_bec_post: "",
  });
  const validation = {
    nombre_post: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    apellido_post: { regex: /^[a-zA-Z\s]{1,20}$/, isValid: true },
    ci_bec_post: { regex: /^\d{6,12}$/, isValid: true },
    cel_bec_post: { regex: /^\d{8,8}$/, isValid: true },
    email_post: {
      regex:
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      isValid: false,
    },
  };
  const [isValid, setIsValid] = useState({
    nombre_post: true,
    apellido_post: true,
    email_post: false,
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
  /////Crear Usuario Postulante
  async function peticionPost(e) {
    e.preventDefault();
    const data = {
      nombre_post: usuarioSeleccionado.nombre_post,
      apellido_post: usuarioSeleccionado.apellido_post,
      ci_bec_post: usuarioSeleccionado.ci_bec_post,
      email_post: usuarioSeleccionado.email_post,
      cel_bec_post: usuarioSeleccionado.cel_bec_post,
    };

    try {
      const res = await axios.post(`${baseUrl}?action=addPostReg`, data, {
        headers: { "Content-Type": "application/json" },
      });
      console.log(res.data);
      mostrarAlertaN();
    } catch (error) {
      console.log(error.response?.data || error);
      mostrarAlertaError();
    }
  }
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
  const mostrarAlertaError = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Error!",
      text: "No se pudo registrar.",
      timer: 5000,
      icon: "error", // corregido aquí
    });
  };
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
        <Form>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>Nombres: </Label>
                <Input
                  type="text"
                  className="form-control"
                  name="nombre_post"
                  value={usuarioSeleccionado.nombre_post}
                  onChange={handleChange}
                />
                {!isValid.nombre_post && (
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
                  name="apellido_post"
                  value={usuarioSeleccionado.apellido_post}
                  onChange={handleChange}
                />
                {!isValid.apellido_post && (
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
                  name="email_post"
                  value={usuarioSeleccionado.email_post}
                  onChange={handleChange}
                />
                {!isValid.email_post && (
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
                  <span style={{ color: "red" }}>Formato no válido</span>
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
              !isValid.nombre_post ||
              !isValid.apellido_post ||
              !isValid.ci_bec_post ||
              !isValid.email_post ||
              !isValid.cel_bec_post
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
