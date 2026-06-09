// react.js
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
    cel_bec_post: { regex: /^\d{8}$/, isValid: true },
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
    setUsuarioSeleccionado((prev) => ({ ...prev, [name]: value }));
    const isValidValue = validation[name].regex.test(value);
    setIsValid((prev) => ({ ...prev, [name]: isValidValue }));
  };

  // Alertas
  const mostrarAlertaError = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Error!",
      text: "No se pudo registrar.",
      timer: 5000,
      icon: "error",
    });
  };

  const mostrarAlertaC = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Éxito!",
      text: "Documento Cargado.",
      timer: 5000,
      icon: "success",
    });
  };

  const [isEnabled, setIsEnabled] = useState(false);
  const [imagenDoc, setImagenDoc] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImagenDoc(e.target.files[0]);
      setIsEnabled(true);
    } else {
      setImagenDoc(null);
      setIsEnabled(false);
    }
  };

  const baseUrl = "https://bqef-bo.com/api/A/apiDash.php";

  const handleSubmit = async () => {
    try {
      if (!imagenDoc) {
        alert("Por favor, selecciona un documento antes de guardar.");
        return;
      }

      const data = {
        ...usuarioSeleccionado,
      };

      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result.split(",")[1]; // cadena base64
        data.archivo_form = base64Data;

        // Enviar datos como JSON
        const res = await axios.post(`${baseUrl}?action=addPostReg`, data, {
          headers: { "Content-Type": "application/json" },
        });
        if (res.data.msg) {
          mostrarAlertaC();
          // Limpiar campos
          setUsuarioSeleccionado({
            nombre_post: "",
            apellido_post: "",
            email_post: "",
            ci_bec_post: "",
            cel_bec_post: "",
          });
          setImagenDoc(null);
          setIsEnabled(false);
        } else {
          mostrarAlertaError();
        }
        console.log("Respuesta del servidor:", res.data);
      };
      reader.readAsDataURL(imagenDoc);
    } catch (error) {
      console.error("Error en la petición:", error);
      mostrarAlertaError();
    }
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle} size="lg">
      <ModalHeader toggle={toggle}>Postulación a la Beca</ModalHeader>
      <ModalBody>
        <Form>
          {/* Campos */}
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>Nombres:</Label>
                <Input
                  type="text"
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
                <Label>Apellidos:</Label>
                <Input
                  type="text"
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
          {/* Otros campos */}
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Correo:</Label>
                <Input
                  type="text"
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
                <Label>Carnet de Identidad:</Label>
                <Input
                  type="number"
                  name="ci_bec_post"
                  value={usuarioSeleccionado.ci_bec_post}
                  onChange={handleChange}
                />
                {!isValid.ci_bec_post && (
                  <span style={{ color: "red" }}>Formato no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Celular:</Label>
                <Input
                  type="text"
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
          {/* Archivo */}
          <Row>
            <Col md={12}>
              <FormGroup>
                <Label>Documentos:</Label>
                <Input
                  type="file"
                  accept="application/*"
                  onChange={handleFileChange}
                />
              </FormGroup>
            </Col>
          </Row>
          {/* Botón */}
          <Button
            color="success"
            size="lg"
            onClick={handleSubmit}
            disabled={
              !isValid.nombre_post ||
              !isValid.apellido_post ||
              !isValid.ci_bec_post ||
              !isValid.email_post ||
              !isValid.cel_bec_post ||
              !isEnabled
            }
          >
            Guardar y Cargar
          </Button>
        </Form>
      </ModalBody>
    </Modal>
  );
};

export default ModalRegPost;
