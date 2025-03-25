import React, { useState, useEffect } from "react";
import {
  FormGroup,
  Input,
  Row,
  Form,
  Col,
  Label,
  Button,
  Table,
  Container,
  TabPane,
  TabContent,
  NavLink,
  NavItem,
  Nav,
} from "reactstrap";
import "./Registro.scss"; // Importa el archivo CSS
import classnames from "classnames";
// import "../Bec/bec.scss";
import axios from "axios";
import Swal from "sweetalert2";

function RegPost() {
  const [data, setData] = useState({
    ///1
    nombre_post: "",
    apellido_post: "",
    fec_bec_post: "",
    exp_bec_post: "",
    edad_post: "",
    servmil_post: "",
    celular_post: "",
    ci_bec_post: "",
    nacion_post: "",
    email_post: "",
    dir_post: "",
    ///2
    tipo_carr: "",
    carr_dep: "",
    prov_bec: "",
    sem_carr: "",
    sem_ing: "",
    sem_ult: "",
    ci_pad: "",
    tel_pad: "",
    ciu_pad: "",
    prov_pad: "",
    loc_pad: "",
    ocu_pad: "",
    ci_mad: "",
    tel_mad: "",
    ciu_mad: "",
    prov_mad: "",
    loc_mad: "",
    ocu_mad: "",
    bec_sino: "",
    tipo_bec: "",
    lug_bec: "",
    preg_cinco: "",
    preg_seis: "",
    preg_siete: "",
    preg_ocho: "",
    preg_nueve: "",
    preg_diez: "",
    lugfec_post: "",
  });
  // Definir un objeto de validación con patrones de expresiones regulares y estados de validación iniciales
  const validation = {
    ///1
    nombre_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    apellido_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    ci_bec_post: { regex: /^\d{1,12}$/, isValid: true },
    nacion_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    exp_bec_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    fec_bec_post: {
      isValid: false,
      validate: (value) => {
        // Verificar si la fecha está en el formato correcto
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/; // YYYY-MM-DD
        if (!value.match(dateRegex)) {
          return false;
        }

        // Verificación adicional: convertir la cadena en un objeto Date y validar.
        const date = new Date(value);
        // Comprobar que la fecha es válida
        if (isNaN(date.getTime())) {
          return false; // Fecha no válida
        }

        // Aquí podrías añadir lógica para validar un rango específico o condiciones adicionales.

        return true; // La fecha es válida
      },
    },
    edad_post: {
      regex: /^\d{1,3}$/,
      isValid: true,
    },
    servmil_post: {
      regex: /^\d{1,4}$/,
      isValid: true,
    },
    celular_post: { regex: /^\d{8,12}$/, isValid: true },
    email_post: {
      regex:
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      isValid: false,
    },
    dir_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,50}$/,
      isValid: true,
    },
    ///2
    celular: { regex: /^\d{8,12}$/, isValid: true },
    reg_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,30}$/,
      isValid: true,
    },

    facultad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    tipo_inst: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    tipo_carr: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    carr_dep: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    prov_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    sem_carr: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,8}$/,
      isValid: true,
    },
    sem_ing: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,8}$/,
      isValid: true,
    },
    sem_ult: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,8}$/,
      isValid: true,
    },
    anio: { regex: /^\d{4,4}$/, isValid: true },
    ci_pad: { regex: /^\d{8,12}$/, isValid: true },
    tel_pad: { regex: /^\d{8,12}$/, isValid: true },
    ciu_pad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    prov_pad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    loc_pad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    ocu_pad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    ci_mad: { regex: /^\d{8,12}$/, isValid: true },
    tel_mad: { regex: /^\d{8,12}$/, isValid: true },
    ciu_mad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    prov_mad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    loc_mad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    ocu_mad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    bec_sino: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,2}$/,
      isValid: true,
    },
    tipo_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    lug_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    preg_cinco: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,100}$/,
      isValid: true,
    },
    preg_seis: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,100}$/,
      isValid: true,
    },
    preg_siete: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,100}$/,
      isValid: true,
    },
    preg_ocho: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,100}$/,
      isValid: true,
    },
    preg_nueve: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,100}$/,
      isValid: true,
    },
    preg_diez: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,200}$/,
      isValid: true,
    },
    lugfec_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s.,]{1,50}$/,
      isValid: true,
    },
  };

  const [isValid, setIsValid] = useState({
    ///1
    nombre_post: true,
    apellido_post: true,
    exp_bec_post: true,
    fec_bec_post: true,
    edad_post: true,
    servmil_post: true,
    celular_post: true,
    email_post: true,
    ci_bec_post: true,
    nacion_post: true,
    dir_post: true,
    ///2
    tipo_carr: true,
    carr_dep: true,
    prov_bec: true,
    sem_carr: true,
    sem_ing: true,
    sem_ult: true,
    reg_bec: true,
    anio: true,
    ci_pad: true,
    tel_pad: true,
    ciu_pad: true,
    prov_pad: true,
    loc_pad: true,
    ocu_pad: true,
    nom_mad: true,
    ci_mad: true,
    tel_mad: true,
    ciu_mad: true,
    prov_mad: true,
    loc_mad: true,
    ocu_mad: true,
    bec_sino: true,
    tipo_bec: true,
    lug_bec: true,
    preg_cinco: true,
    preg_seis: true,
    preg_siete: true,
    preg_ocho: true,
    preg_nueve: true,
    preg_diez: true,
    lugfec_post: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Actualizar el estado de los datos
    setData((prevState) => ({ ...prevState, [name]: value }));

    // Validación específica para el campo de fecha
    if (name === "fec_bec_post") {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/; // Valida el formato YYYY-MM-DD
      const isValidValue = dateRegex.test(value); // Comprueba el formato

      // Validar si la fecha es válida
      const date = new Date(value);
      const isDateValid = isValidValue && !isNaN(date.getTime()); // Revisa que sea una fecha válida

      setIsValid((prevState) => ({ ...prevState, [name]: isDateValid }));
    } else {
      // Para otros campos, utilizar la validación existente
      const isValidValue = validation[name].regex.test(value);
      setIsValid((prevState) => ({ ...prevState, [name]: isValidValue }));
    }
  };
  ///Mostrar Datos Becario
  const peticionGet = async () => {
    await axios
      .get(`https://bqef-bo.com/api/B/regB.php`, {
        params: {
          id: sessionStorage.getItem("iduser"),
        },
      })
      .then((response) => {
        // // ////console.log(response.data);;
        setData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const peticionPut = async () => {
    var f = new FormData();
    ////1
    f.append("nombre_post", data.nombre_post);
    f.append("apellido_post", data.apellido_post);
    f.append("fec_bec_post", data.fec_bec_post);
    f.append("exp_bec_post", data.exp_bec_post);
    f.append("edad_post", data.edad_post);
    f.append("ci_bec_post", data.ci_bec_post);
    f.append("nacion_post", data.nacion_post);
    f.append("servmil_post", data.servmil_post);
    f.append("celular_post", data.celular_post);
    f.append("email_post", data.email_post);
    f.append("dir_post", data.dir_post);
    ////2
    f.append("sem_carr", data.sem_carr);
    f.append("sem_ing", data.sem_ing);
    f.append("sem_ult", data.sem_ult);
    f.append("reg_bec", data.reg_bec);
    f.append("institucion", data.institucion);
    f.append("anio", data.anio);
    f.append("ciudad", data.ciudad);
    f.append("direccion", data.direccion);
    f.append("nom_pad", data.nom_pad);
    f.append("ci_pad", data.ci_pad);
    f.append("tel_pad", data.tel_pad);
    f.append("ciu_pad", data.ciu_pad);
    f.append("prov_pad", data.prov_pad);
    f.append("loc_pad", data.loc_pad);
    f.append("ocu_pad", data.ocu_pad);
    f.append("nom_mad", data.nom_mad);
    f.append("ci_mad", data.ci_mad);
    f.append("tel_mad", data.tel_mad);
    f.append("ciu_mad", data.ciu_mad);
    f.append("prov_mad", data.prov_mad);
    f.append("loc_mad", data.loc_mad);
    f.append("ocu_mad", data.ocu_mad);
    f.append("bec_sino", data.bec_sino);
    f.append("tipo_bec", data.tipo_bec);
    f.append("lug_bec", data.lug_bec);
    f.append("preg_cinco", data.preg_cinco);
    f.append("preg_seis", data.preg_seis);
    f.append("preg_siete", data.preg_siete);
    f.append("preg_ocho", data.preg_ocho);
    f.append("preg_nueve", data.preg_nueve);
    f.append("preg_diez", data.preg_diez);
    f.append("lugfec_post", data.lugfec_post);
    f.append("METHOD", "PUT");
    await axios
      .post(`https://bqef-bo.com/api/B/regB.php`, f, {
        params: { id: data.id, idB: sessionStorage.getItem("iduser") },
      })
      .then((response) => {
        setData(response.data);
        // // ////console.log(response.data);;
        mostrarAlertaU();
        peticionGet();
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    peticionGet();
  }, []);
  ////ALERTAS
  const mostrarAlertaU = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Éxito!",
      text: "Registro Actualizado.",
      timer: 5000,
      icon: "success",
    });
  };
  //////imagen foto
  const [datai, setDatai] = useState({ imagen_post: null });
  const [imagePreview, setImagePreview] = useState("");

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Guardar el archivo en el estado
      setDatai({ ...datai, imagen_post: file });

      // Crear una URL de vista previa
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  ////
  const [activeTab, setActiveTab] = useState("1");
  // const [formData, setFormData] = useState({
  //   nombre: "",
  //   apellido: "",
  //   email: "",
  //   telefono: "",
  //   relacion: "",
  //   empresa: "",
  //   puesto: "",
  // });
  const toggle = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   localStorage.setItem("registroInfo", JSON.stringify(formData));
  //   alert("Información guardada localmente");
  // };
  return (
    <div id="main_content">
      <div className="tra">
        <div className="tra title-form">
          <h2 className>FORMULARIO PARA POSTULANTES A LA BECA</h2>
        </div>
        <div>
          <Nav tabs>
            <NavItem>
              <NavLink
                className={classnames({ active: activeTab === "1" })}
                onClick={() => toggle("1")}>
                <b>Información de datos personales</b>
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                className={classnames({ active: activeTab === "2" })}
                onClick={() => toggle("2")}>
                <b>Formación primaria y secundaria</b>
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                className={classnames({ active: activeTab === "3" })}
                onClick={() => toggle("3")}>
                <b>Proceso de formación en educación superior</b>
              </NavLink>
            </NavItem>
          </Nav>
          <TabContent activeTab={activeTab}>
            <TabPane tabId="1">
              <Form onSubmit={peticionPut} className="frm">
                <Row>
                  {imagePreview && (
                    <div>
                      <Label>Vista Previa:</Label>
                      <img
                        src={imagePreview}
                        alt="Vista previa"
                        style={{
                          maxWidth: "100%",
                          maxHeight: "200px",
                          marginTop: "10px",
                        }}
                      />
                    </div>
                  )}
                  <FormGroup>
                    <Label>Foto Postulante:</Label>
                    <Input
                      name="imagen_post"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </FormGroup>
                </Row>
                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label>Nombres:</Label>
                      <Input
                        name="nombre_post"
                        type="text"
                        onChange={handleChange}
                        value={data.nombre_post}
                      />
                      {!isValid.nombre_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 20 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={4}>
                    <FormGroup>
                      <Label>Apellidos:</Label>
                      <Input
                        name="apellido_post"
                        type="text"
                        onChange={handleChange}
                        value={data.apellido_post}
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
                      <Label>Cédula Identidad:</Label>
                      <Input
                        name="ci_bec_post"
                        type="text"
                        onChange={handleChange}
                        value={data.ci_bec_post}
                      />
                      {!isValid.ci_bec_post && (
                        <span style={{ color: "red" }}>
                          Deben ser solo números
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={4}>
                    <FormGroup>
                      <Label>Expedido:</Label>
                      <Input
                        name="exp_bec_post"
                        type="text"
                        onChange={handleChange}
                        value={data.exp_bec_post}
                      />
                      {!isValid.exp_bec_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={4}>
                    <FormGroup>
                      <Label>Fecha nacimiento:</Label>
                      <Input
                        name="fec_bec_post"
                        type="date" // Cambiado de "text" a "date"
                        onChange={handleChange}
                        value={data.fec_bec_post}
                      />
                      {!isValid.fec_bec_post && (
                        <span style={{ color: "red" }}>Seleccionar fecha</span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Edad:</Label>
                      <Input
                        name="edad_post"
                        type="number" // Cambiar a 'number'
                        onChange={handleChange}
                        value={data.edad_post}
                      />
                      {!isValid.edad_post && (
                        <span style={{ color: "red" }}>
                          Solo números, máximo 3 cifras
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Nacionalidad:</Label>
                      <Input
                        name="nacion_post"
                        type="text"
                        onChange={handleChange}
                        value={data.nacion_post}
                      />
                      {!isValid.nacion_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 20 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Año que prestó su Servicio Militar:</Label>
                      <Input
                        name="servmil_post"
                        type="number"
                        onChange={handleChange}
                        value={data.servmil_post}
                      />
                      {!isValid.servmil_post && (
                        <span style={{ color: "red" }}>Formato no válido</span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Celular:</Label>
                      <Input
                        name="celular_post"
                        type="text"
                        onChange={handleChange}
                        value={data.celular_post}
                      />
                      {!isValid.celular_post && (
                        <span style={{ color: "red" }}>
                          Número celular no válido
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label>Correo electrónico:</Label>
                      <Input
                        name="email_post"
                        type="text"
                        onChange={handleChange}
                        value={data.email_post}
                      />
                      {!isValid.email_post && (
                        <span style={{ color: "red" }}>Correo no válido</span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={8}>
                    <FormGroup>
                      <Label>Dirección (donde vive actualmente):</Label>
                      <Input
                        name="dir_post"
                        type="text"
                        onChange={handleChange}
                        value={data.dir_post}
                      />
                      {!isValid.dir_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 50 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Button type="submit" className="btn btn-success" size="lg">
                  Guardar
                </Button>
              </Form>
            </TabPane>
            <TabPane tabId="2">
              <Form onSubmit={peticionPut} className="frm">
                <Row>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Intitución educativa:</Label>
                      <Input
                        name="inst_post"
                        type="text"
                        onChange={handleChange}
                        value={data.inst_post}
                      />
                      {!isValid.inst_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label for="tipcol_post">Tipo nstitución:</Label>
                      <Input
                        type="select"
                        name="tipcol_post"
                        id="tipcol_post"
                        onChange={handleChange}
                        value={data.tipcol_post}>
                        <option value="">Seleccione una opción</option>
                        <option value="Particular">Particular</option>
                        <option value="Convenio">Convenio</option>
                        <option value="Publico">Público</option>
                      </Input>
                      {!isValid.tipcol_post && (
                        <span style={{ color: "red" }}>
                          Debes seleccionar una opción
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label>¿En qué año te graduaste del colegio?:</Label>
                      <Input
                        name="gradcol_post"
                        type="text"
                        onChange={handleChange}
                        value={data.gradcol_post}
                      />
                      {!isValid.gradcol_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <FormGroup>
                      <Label>
                        ¿Cuál es el promedio de calificaciones que obtuviste en
                        6to. de secudaria?:
                      </Label>
                      <Input
                        name="prom_post"
                        type="text"
                        onChange={handleChange}
                        value={data.prom_post}
                      />
                      {!isValid.prom_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={6}>
                    <FormGroup>
                      <Label>
                        Despues de graduarte de colegio, ¿qué actividades
                        realizaste? (estudios o trabajos):
                      </Label>
                      <Input
                        name="trab_post"
                        type="text"
                        onChange={handleChange}
                        value={data.trab_post}
                      />
                      {!isValid.trab_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 150 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Button type="submit" className="btn btn-success" size="lg">
                  Guardar
                </Button>
              </Form>
            </TabPane>
            <TabPane tabId="3">
              <Form onSubmit={peticionPut} className="frm">
                <Row>
                  <Col md={5}>
                    <FormGroup>
                      <Label>Institución de educación superior:</Label>
                      <Input
                        name="instsup_pad"
                        type="text"
                        onChange={handleChange}
                        value={data.instsup_pad}
                      />
                      {!isValid.instsup_pad && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={5}>
                    <FormGroup>
                      <Label>Dirección de la Institución:</Label>
                      <Input
                        name="dirinst_post"
                        type="text"
                        onChange={handleChange}
                        value={data.dirinst_post}
                      />
                      {!isValid.dirinst_post && (
                        <span style={{ color: "red" }}>
                          Deben ser solo números
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={2}>
                    <FormGroup>
                      <Label for="tipinst_post">Tipo institución:</Label>
                      <Input
                        type="select"
                        name="tipinst_post"
                        id="tipinst_post"
                        onChange={handleChange}
                        value={data.tipinst_post}>
                        <option value="">Seleccione una opción</option>
                        <option value="Convenio">Público</option>
                        <option value="Publico">Particular</option>
                      </Input>
                      {!isValid.tipinst_post && (
                        <span style={{ color: "red" }}>
                          Debes seleccionar una opción
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={5}>
                    <FormGroup>
                      <Label>
                        Si es una Institución Particular, ¿cuánto paga
                        mensualmente? Bs/$us:
                      </Label>
                      <Input
                        name="paginst_post"
                        type="text"
                        onChange={handleChange}
                        value={data.paginst_post}
                      />
                      {!isValid.paginst_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={2}>
                    <FormGroup>
                      <Label>Año de ingreso a la institución:</Label>
                      <Input
                        name="anioing_post"
                        type="text"
                        onChange={handleChange}
                        value={data.anioing_post}
                      />
                      {!isValid.anioing_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={2}>
                    <FormGroup>
                      <Label>Nº de Matricula:</Label>
                      <Input
                        name="matri_post"
                        type="text"
                        onChange={handleChange}
                        value={data.matri_post}
                      />
                      {!isValid.matri_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Carrera:</Label>
                      <Input
                        name="carr_post"
                        type="text"
                        onChange={handleChange}
                        value={data.carr_post}
                      />
                      {!isValid.carr_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Semestre/Año que cursa:</Label>
                      <Input
                        name="semcurs_post"
                        type="text"
                        onChange={handleChange}
                        value={data.semcurs_post}
                      />
                      {!isValid.semcurs_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Container>
                    <div className="table-responsive">
                      <Table
                        size="sm"
                        bordered
                        style={{ width: "50%", borderradius: "3px" }}>
                        <thead>
                          <tr>
                            <th>Semestre</th>
                            <th>Promedio</th>
                            <th>Año</th>
                            <th>Promedio</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>1º Primer</td>
                            <td>
                              <Input
                                name="prom1_post"
                                type="text"
                                onChange={handleChange}
                                value={data.prom1_post}
                              />
                              {!isValid.prom1_post && (
                                <span style={{ color: "red" }}>
                                  Solo números
                                </span>
                              )}
                            </td>
                            <td>1º Primer</td>
                            <td>
                              <Input
                                name="promA1_post"
                                type="text"
                                onChange={handleChange}
                                value={data.promA1_post}
                              />
                              {!isValid.promA1_post && (
                                <span style={{ color: "red" }}>
                                  Solo números
                                </span>
                              )}
                            </td>
                          </tr>
                          <tr>
                            <td>2º Segundo</td>
                            <td>
                              <Input
                                name="prom2_post"
                                type="text"
                                onChange={handleChange}
                                value={data.prom2_post}
                              />
                              {!isValid.prom2_post && (
                                <span style={{ color: "red" }}>
                                  Solo números
                                </span>
                              )}
                            </td>
                            <td>2º Segundo</td>
                            <td>
                              <Input
                                name="promA2_post"
                                type="text"
                                onChange={handleChange}
                                value={data.promA2_post}
                              />
                              {!isValid.promA2_post && (
                                <span style={{ color: "red" }}>
                                  Solo números
                                </span>
                              )}
                            </td>
                          </tr>
                          <tr>
                            <td>3º Tercer</td>
                            <td>
                              <Input
                                name="prom3_post"
                                type="text"
                                onChange={handleChange}
                                value={data.prom3_post}
                              />
                              {!isValid.prom3_post && (
                                <span style={{ color: "red" }}>
                                  Solo números
                                </span>
                              )}
                            </td>
                            <td>3º Tercer</td>
                            <td>
                              <Input
                                name="promA3_post"
                                type="text"
                                onChange={handleChange}
                                value={data.promA3_post}
                              />
                              {!isValid.promA3_post && (
                                <span style={{ color: "red" }}>
                                  Solo números
                                </span>
                              )}
                            </td>
                          </tr>
                          <tr>
                            <td>4º Cuarto</td>
                            <td>
                              <Input
                                name="prom4_post"
                                type="text"
                                onChange={handleChange}
                                value={data.prom4_post}
                              />
                              {!isValid.prom4_post && (
                                <span style={{ color: "red" }}>
                                  Solo números
                                </span>
                              )}
                            </td>
                            <td>4º Cuarto</td>
                            <td>
                              <Input
                                name="promA4_post"
                                type="text"
                                onChange={handleChange}
                                value={data.promA4_post}
                              />
                              {!isValid.promA4_post && (
                                <span style={{ color: "red" }}>
                                  Solo números
                                </span>
                              )}
                            </td>
                          </tr>
                        </tbody>
                      </Table>
                    </div>
                  </Container>
                </Row>
                <Row>
                  <Col md={12}>
                    <FormGroup>
                      <Label>¿Por qué decidio estudiar esa carrera?</Label>
                      <Input
                        name="xqcarr_post"
                        type="text"
                        onChange={handleChange}
                        value={data.xqcarr_post}
                      />
                      {!isValid.xqcarr_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={12}>
                    <FormGroup>
                      <Label>
                        ¿Quién/es o cómo han sido cubierto sus gastos de estudio
                        hasta el momento?
                      </Label>
                      <Input
                        name="gast_post"
                        type="text"
                        onChange={handleChange}
                        value={data.gast_post}
                      />
                      {!isValid.gast_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={9}>
                    <FormGroup>
                      <Label>
                        ¿Cuántos semestres o años de estudio es la carrera?
                      </Label>
                      <Input
                        name="semanio_post"
                        type="text"
                        onChange={handleChange}
                        value={data.semanio_post}
                      />
                      {!isValid.semanio_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label for="turnstu_post">Turno de Estudio:</Label>
                      <Input
                        type="select"
                        name="turnstu_post"
                        id="turnstu_post"
                        onChange={handleChange}
                        value={data.turnstu_post}>
                        <option value="">Seleccione una opción</option>
                        <option value="Convenio">Mañana</option>
                        <option value="Publico">Tarde</option>
                        <option value="Publico">Noche</option>
                      </Input>
                      {!isValid.turnstu_post && (
                        <span style={{ color: "red" }}>
                          Debes seleccionar una opción
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <FormGroup>
                      <Label>
                        Distancia de casa a la Institución de estudio:
                      </Label>
                      <Input
                        name="diststu_post"
                        type="text"
                        onChange={handleChange}
                        value={data.diststu_post}
                      />
                      {!isValid.diststu_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={6}>
                    <FormGroup>
                      <Label>
                        ¿Por qué medio se traslada a la Institucion donde
                        estudia?
                      </Label>
                      <Input
                        name="xqmedio_post"
                        type="text"
                        onChange={handleChange}
                        value={data.xqmedio_post}
                      />
                      {!isValid.xqmedio_post && (
                        <span style={{ color: "red" }}>
                          Deben ser solo números
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={6}>
                    <FormGroup>
                      <Label>
                        Si tiene un cuarto alquilado a causa de su estudio,
                        ¿cuánto paga mensulamente?
                      </Label>
                      <Input
                        name="cuartpag_post"
                        type="text"
                        onChange={handleChange}
                        value={data.cuartpag_post}
                      />
                      {!isValid.cuartpag_post && (
                        <span style={{ color: "red" }}>
                          Número celular no válido
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={6}>
                    <FormGroup>
                      <Label>
                        ¿Qué otras actividades realizas fuera de tu estudio?
                        (detallar)
                      </Label>
                      <Input
                        name="otract_post"
                        type="text"
                        onChange={handleChange}
                        value={data.otract_post}
                      />
                      {!isValid.otract_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Button type="submit" className="btn btn-success" size="lg">
                  Guardar
                </Button>
              </Form>
            </TabPane>
          </TabContent>
        </div>
        {/*<Form className="frm">
           Personal Information
          <h2>1. Información de datos personales</h2>
          <Row>
            {imagePreview && (
              <div>
                <Label>Vista Previa:</Label>
                <img
                  src={imagePreview}
                  alt="Vista previa"
                  style={{
                    maxWidth: "100%",
                    maxHeight: "200px",
                    marginTop: "10px",
                  }}
                />
              </div>
            )}
            <FormGroup>
              <Label>Foto Postulante:</Label>
              <Input
                name="imagen_post"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </FormGroup>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Nombres:</Label>
                <Input
                  name="nombre_post"
                  type="text"
                  onChange={handleChange}
                  value={data.nombre_post}
                />
                {!isValid.nombre_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Apellidos:</Label>
                <Input
                  name="apellido_post"
                  type="text"
                  onChange={handleChange}
                  value={data.apellido_post}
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
                <Label>Cédula Identidad:</Label>
                <Input
                  name="ci_bec_post"
                  type="text"
                  onChange={handleChange}
                  value={data.ci_bec_post}
                />
                {!isValid.ci_bec_post && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Expedido:</Label>
                <Input
                  name="exp_bec_post"
                  type="text"
                  onChange={handleChange}
                  value={data.exp_bec_post}
                />
                {!isValid.exp_bec_post && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Fecha nacimiento:</Label>
                <Input
                  name="fec_bec_post"
                  type="text"
                  onChange={handleChange}
                  value={data.fec_bec_post}
                />
                {!isValid.fec_bec_post && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={3}>
              <FormGroup>
                <Label>Edad:</Label>
                <Input
                  name="edad_post"
                  type="text"
                  onChange={handleChange}
                  value={data.edad_post}
                />
                {!isValid.edad_post && (
                  <span style={{ color: "red" }}>Correo no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Nacionalidad:</Label>
                <Input
                  name="nacion_post"
                  type="text"
                  onChange={handleChange}
                  value={data.nacion_post}
                />
                {!isValid.nacion_post && (
                  <span style={{ color: "red" }}>Correo no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Año que prestó su Servicio Militar:</Label>
                <Input
                  name="servmil_post"
                  type="text"
                  onChange={handleChange}
                  value={data.servmil_post}
                />
                {!isValid.servmil_post && (
                  <span style={{ color: "red" }}>Correo no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Celular:</Label>
                <Input
                  name="celular_post"
                  type="text"
                  onChange={handleChange}
                  value={data.celular_post}
                />
                {!isValid.celular_post && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Correo electrónico:</Label>
                <Input
                  name="email_post"
                  type="text"
                  onChange={handleChange}
                  value={data.email_post}
                />
                {!isValid.email_post && (
                  <span style={{ color: "red" }}>Correo no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={8}>
              <FormGroup>
                <Label>Dirección (donde vive actualmente):</Label>
                <Input
                  name="dir_post"
                  type="text"
                  onChange={handleChange}
                  value={data.dir_post}
                />
                <span style={{ color: "red" }}>
                  El texto debe tener como máximo 50 letras y espacios
                </span>
              </FormGroup>
            </Col>
          </Row> */}
        {/* Educational Center Details
          <h2>2. Formación primaria y secundaria</h2>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>Intitución educativa:</Label>
                <Input
                  name="inst_post"
                  type="text"
                  onChange={handleChange}
                  value={data.inst_post}
                />
                {!isValid.inst_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label for="tipcol_post">Tipo nstitución:</Label>
                <Input
                  type="select"
                  name="tipcol_post"
                  id="tipcol_post"
                  onChange={handleChange}
                  value={data.tipcol_post}>
                  <option value="">Seleccione una opción</option>
                  <option value="Particular">Particular</option>
                  <option value="Convenio">Convenio</option>
                  <option value="Publico">Público</option>
                </Input>
                {!isValid.tipcol_post && (
                  <span style={{ color: "red" }}>
                    Debes seleccionar una opción
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>¿En qué año te graduaste del colegio?:</Label>
                <Input
                  name="gradcol_post"
                  type="text"
                  onChange={handleChange}
                  value={data.gradcol_post}
                />
                {!isValid.gradcol_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>
                  ¿Cuál es el promedio de calificaciones que obtuviste en 6to.
                  de secudaria?:
                </Label>
                <Input
                  name="prom_post"
                  type="text"
                  onChange={handleChange}
                  value={data.prom_post}
                />
                {!isValid.prom_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>
                  Despues de graduarte de colegio, ¿qué actividades realizaste?
                  (estudios o trabajos):
                </Label>
                <Input
                  name="trab_post"
                  type="text"
                  onChange={handleChange}
                  value={data.trab_post}
                />
                {!isValid.trab_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 150 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <h2>3. Proceso de formación en educación superior</h2>
          <Row>
            <Col md={5}>
              <FormGroup>
                <Label>Institución de educación superior:</Label>
                <Input
                  name="instsup_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.instsup_pad}
                />
                {!isValid.instsup_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={5}>
              <FormGroup>
                <Label>Dirección de la Institución:</Label>
                <Input
                  name="dirinst_post"
                  type="text"
                  onChange={handleChange}
                  value={data.dirinst_post}
                />
                {!isValid.dirinst_post && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label for="tipinst_post">Tipo institución:</Label>
                <Input
                  type="select"
                  name="tipinst_post"
                  id="tipinst_post"
                  onChange={handleChange}
                  value={data.tipinst_post}>
                  <option value="">Seleccione una opción</option>
                  <option value="Convenio">Público</option>
                  <option value="Publico">Particular</option>
                </Input>
                {!isValid.tipinst_post && (
                  <span style={{ color: "red" }}>
                    Debes seleccionar una opción
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={5}>
              <FormGroup>
                <Label>
                  Si es una Institución Particular, ¿cuánto paga mensualmente?
                  Bs/$us:
                </Label>
                <Input
                  name="paginst_post"
                  type="text"
                  onChange={handleChange}
                  value={data.paginst_post}
                />
                {!isValid.paginst_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Año de ingreso a la institución:</Label>
                <Input
                  name="anioing_post"
                  type="text"
                  onChange={handleChange}
                  value={data.anioing_post}
                />
                {!isValid.anioing_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Nº de Matricula:</Label>
                <Input
                  name="matri_post"
                  type="text"
                  onChange={handleChange}
                  value={data.matri_post}
                />
                {!isValid.matri_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>Carrera:</Label>
                <Input
                  name="carr_post"
                  type="text"
                  onChange={handleChange}
                  value={data.carr_post}
                />
                {!isValid.carr_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>Semestre/Año que cursa:</Label>
                <Input
                  name="semcurs_post"
                  type="text"
                  onChange={handleChange}
                  value={data.semcurs_post}
                />
                {!isValid.semcurs_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Container>
              <div className="table-responsive">
                <Table
                  size="sm"
                  bordered
                  style={{ width: "50%", borderradius: "3px" }}>
                  <thead>
                    <tr>
                      <th>Semestre</th>
                      <th>Promedio</th>
                      <th>Año</th>
                      <th>Promedio</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1º Primer</td>
                      <td>
                        <Input
                          name="prom1_post"
                          type="text"
                          onChange={handleChange}
                          value={data.prom1_post}
                        />
                        {!isValid.prom1_post && (
                          <span style={{ color: "red" }}>Solo números</span>
                        )}
                      </td>
                      <td>1º Primer</td>
                      <td>
                        <Input
                          name="promA1_post"
                          type="text"
                          onChange={handleChange}
                          value={data.promA1_post}
                        />
                        {!isValid.promA1_post && (
                          <span style={{ color: "red" }}>Solo números</span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>2º Segundo</td>
                      <td>
                        <Input
                          name="prom2_post"
                          type="text"
                          onChange={handleChange}
                          value={data.prom2_post}
                        />
                        {!isValid.prom2_post && (
                          <span style={{ color: "red" }}>Solo números</span>
                        )}
                      </td>
                      <td>2º Segundo</td>
                      <td>
                        <Input
                          name="promA2_post"
                          type="text"
                          onChange={handleChange}
                          value={data.promA2_post}
                        />
                        {!isValid.promA2_post && (
                          <span style={{ color: "red" }}>Solo números</span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>3º Tercer</td>
                      <td>
                        <Input
                          name="prom3_post"
                          type="text"
                          onChange={handleChange}
                          value={data.prom3_post}
                        />
                        {!isValid.prom3_post && (
                          <span style={{ color: "red" }}>Solo números</span>
                        )}
                      </td>
                      <td>3º Tercer</td>
                      <td>
                        <Input
                          name="promA3_post"
                          type="text"
                          onChange={handleChange}
                          value={data.promA3_post}
                        />
                        {!isValid.promA3_post && (
                          <span style={{ color: "red" }}>Solo números</span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>4º Cuarto</td>
                      <td>
                        <Input
                          name="prom4_post"
                          type="text"
                          onChange={handleChange}
                          value={data.prom4_post}
                        />
                        {!isValid.prom4_post && (
                          <span style={{ color: "red" }}>Solo números</span>
                        )}
                      </td>
                      <td>4º Cuarto</td>
                      <td>
                        <Input
                          name="promA4_post"
                          type="text"
                          onChange={handleChange}
                          value={data.promA4_post}
                        />
                        {!isValid.promA4_post && (
                          <span style={{ color: "red" }}>Solo números</span>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </Container>
          </Row>
          <Row>
            <Col md={12}>
              <FormGroup>
                <Label>¿Por qué decidio estudiar esa carrera?</Label>
                <Input
                  name="xqcarr_post"
                  type="text"
                  onChange={handleChange}
                  value={data.xqcarr_post}
                />
                {!isValid.xqcarr_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={12}>
              <FormGroup>
                <Label>
                  ¿Quién/es o cómo han sido cubierto sus gastos de estudio hasta
                  el momento?
                </Label>
                <Input
                  name="gast_post"
                  type="text"
                  onChange={handleChange}
                  value={data.gast_post}
                />
                {!isValid.gast_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={9}>
              <FormGroup>
                <Label>
                  ¿Cuántos semestres o años de estudio es la carrera?
                </Label>
                <Input
                  name="semanio_post"
                  type="text"
                  onChange={handleChange}
                  value={data.semanio_post}
                />
                {!isValid.semanio_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label for="turnstu_post">Turno de Estudio:</Label>
                <Input
                  type="select"
                  name="turnstu_post"
                  id="turnstu_post"
                  onChange={handleChange}
                  value={data.turnstu_post}>
                  <option value="">Seleccione una opción</option>
                  <option value="Convenio">Mañana</option>
                  <option value="Publico">Tarde</option>
                  <option value="Publico">Noche</option>
                </Input>
                {!isValid.turnstu_post && (
                  <span style={{ color: "red" }}>
                    Debes seleccionar una opción
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>Distancia de casa a la Institución de estudio:</Label>
                <Input
                  name="diststu_post"
                  type="text"
                  onChange={handleChange}
                  value={data.diststu_post}
                />
                {!isValid.diststu_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>
                  ¿Por qué medio se traslada a la Institucion donde estudia?
                </Label>
                <Input
                  name="xqmedio_post"
                  type="text"
                  onChange={handleChange}
                  value={data.xqmedio_post}
                />
                {!isValid.xqmedio_post && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>
                  Si tiene un cuarto alquilado a causa de su estudio, ¿cuánto
                  paga mensulamente?
                </Label>
                <Input
                  name="cuartpag_post"
                  type="text"
                  onChange={handleChange}
                  value={data.cuartpag_post}
                />
                {!isValid.cuartpag_post && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>
                  ¿Qué otras actividades realizas fuera de tu estudio?
                  (detallar)
                </Label>
                <Input
                  name="otract_post"
                  type="text"
                  onChange={handleChange}
                  value={data.otract_post}
                />
                {!isValid.otract_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row> */}
        {/* Beca Information
          <h2>4. Datos de la familia</h2>
          <Row>
            <Col md={2}>
              <FormGroup>
                <Label>Si/No:</Label>
                <Input
                  name="bec_sino"
                  type="select"
                  onChange={handleChange}
                  value={data.bec_sino}>
                  <option value="Si">Sí</option>
                  <option value="No">No</option>
                </Input>
                {!isValid.bec_sino && (
                  <span style={{ color: "red" }}>
                    Debe seleccionar una opción.
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={5}>
              <FormGroup>
                <Label>Tipo de beca:</Label>
                <Input
                  name="tipo_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.tipo_bec}
                />
                {!isValid.tipo_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={5}>
              <FormGroup>
                <Label>Lugar:</Label>
                <Input
                  name="lug_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.lug_bec}
                />
                {!isValid.lug_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <h2>
            5. ¿Por qué solicita usted la Beca a la Fundación Quakera para la
            Educación en Bolivia? (Detallar)
          </h2>
          <Row>
            <Col md={12}>
              <FormGroup>
                <Input
                  name="preg_cinco"
                  type="text"
                  onChange={handleChange}
                  value={data.preg_cinco}
                />
                {!isValid.preg_cinco && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 100 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <h2>6. ¿Quién cubre sus gastos de estudio, actualmente?</h2>
          <Row>
            <Col md={12}>
              <FormGroup>
                <Input
                  name="preg_seis"
                  type="text"
                  onChange={handleChange}
                  value={data.preg_seis}
                />
                {!isValid.preg_seis && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 100 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <h2>
            7. ¿Cuáles son tus gastos específicos que tú no puedes cubrir en tu
            estudio?
          </h2>
          <Row>
            <Col md={12}>
              <FormGroup>
                <Input
                  name="preg_siete"
                  type="text"
                  onChange={handleChange}
                  value={data.preg_siete}
                />
                {!isValid.preg_siete && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 100 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <h2>
            8. ¿Cuál es tu presupuesto mensual de gastos en tu estudio? Detallar
            los gastos
          </h2>
          <Row>
            <Col md={12}>
              <FormGroup>
                <Input
                  name="preg_ocho"
                  type="text"
                  onChange={handleChange}
                  value={data.preg_ocho}
                />
                {!isValid.preg_ocho && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 100 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <h2>
            9. ¿Cuáles serían sus obligaciones en caso de ser aceptado como
            Becario/a de esta Institución?
          </h2>
          <Row>
            <Col md={12}>
              <FormGroup>
                <Input
                  name="preg_nueve"
                  type="text"
                  onChange={handleChange}
                  value={data.preg_nueve}
                />
                {!isValid.preg_nueve && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 100 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <h2>
            10. En Bolivian Quaker Education BQE-Bo, sostenido mediante sus
            valores, creemos que todos podemos apoyar al prójimo para ayudar a
            otros que también necesitan vivir bien. Si usted recibe ayuda de
            esta Institución. ¿Qué piensas hacer cuando ya seas profesional y
            estés trabajando para ayudar a otros necesitados, a cambio de la
            ayuda que podías recibir de BQE-Bo?
          </h2>
          <Row>
            <Col md={12}>
              <FormGroup>
                <Input
                  name="preg_diez"
                  type="textarea" // Cambiado de "text" a "textarea"
                  onChange={handleChange}
                  value={data.preg_diez}
                  maxLength={200} // Asegúrate de establecer un límite de caracteres
                />
                {!isValid.preg_diez && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 200 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          Beca Information
          <h5>Lugar y fecha de postulación</h5>
          <Row>
            <Col md={12}>
              <FormGroup>
                <Input
                  name="lugfec_post"
                  type="text"
                  onChange={handleChange}
                  value={data.lugfec_post}
                  placeholder="Ejemplo: La Paz, fecha de mes del 2000" // Texto de ejemplo
                />
                {!isValid.lugfec_post && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 50 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>{" "}
          */}
        <Button
          className="btn btn-success"
          size="lg"
          onClick={() => peticionPut()}
          disabled={
            !isValid.nombre_post ||
            !isValid.apellido_post ||
            !isValid.email_post ||
            !isValid.institucion ||
            !isValid.carrera ||
            !isValid.celular_post ||
            !isValid.ci_bec_post ||
            !isValid.facultad ||
            !isValid.tipo_inst ||
            !isValid.tipo_carr ||
            !isValid.carr_dep ||
            !isValid.prov_bec ||
            !isValid.sem_carr ||
            !isValid.sem_ing ||
            !isValid.sem_ult ||
            !isValid.reg_bec ||
            !isValid.ciudad ||
            !isValid.direccion ||
            !isValid.anio ||
            !isValid.nom_pad ||
            !isValid.ci_pad ||
            !isValid.tel_pad ||
            !isValid.ciu_pad ||
            !isValid.prov_pad ||
            !isValid.loc_pad ||
            !isValid.ocu_pad ||
            !isValid.nom_mad ||
            !isValid.ci_mad ||
            !isValid.tel_mad ||
            !isValid.ciu_mad ||
            !isValid.prov_mad ||
            !isValid.loc_mad ||
            !isValid.ocu_mad ||
            !isValid.bec_sino ||
            !isValid.tipo_bec ||
            !isValid.lug_bec ||
            !isValid.preg_cinco ||
            !isValid.preg_seis ||
            !isValid.preg_siete ||
            !isValid.preg_ocho ||
            !isValid.preg_nueve ||
            !isValid.preg_diez ||
            !isValid.lugfec_post
          }>
          Modificar
        </Button>
        {/* </Form> */}
      </div>
    </div>
  );
}

export default RegPost;
