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
} from "reactstrap";
import "./bec.scss";
import axios from "axios";
import Swal from "sweetalert2";

function RegComp() {
  const [data, setData] = useState({
    ///1. Información Datos Personales
    id: "",
    nombre: "",
    apellido: "",
    id_bec: "",
    ci_bec: "", ////bd
    exp_ci_bec: "", ///bd
    fec_nac_bec: "", ///bd
    edad_bec: "", ///bd
    nacio_bec: "", ///bd
    serv_mil_bec: "", ///bd
    celular: "",
    email: "",
    dir_bec: "", ///bd
    ///2. Formación Primaria y Secundaria
    inst_bec: "", ///
    tip_inst_bec: "", ///
    anio_grad_bec: "", ///
    prom_sec_bec: "", ///
    trab_col_bec: "", ///
    ///3. Proceso de Formación en Educación Superior
    carrera: "",

    anio: "",
    ciudad: "",
    direccion: "",
    nom_pad: "",
    nom_mad: "",
    ///nuevos
  });
  // Definir un objeto de validación con patrones de expresiones regulares y estados de validación iniciales
  const validation = {
    ///1. Información Datos Personales
    nombre: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    apellido: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    ci_bec: { regex: /^\d{8,12}$/, isValid: true },
    exp_ci_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    edad_bec: {
      regex: /^(?:1[01][0-9]|120|[1-9]?\d)(?:\.\d+)?$/,
      isValid: true,
    },
    nacio_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    serv_mil_bec: { regex: /^\d{4,4}$/, isValid: true },
    celular: { regex: /^\d{8,11}$/, isValid: true },
    email: {
      regex:
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      isValid: false,
    },
    dir_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,50}$/,
      isValid: true,
    },
    ///2. Formación Primaria y Secundaria
    inst_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,30}$/,
      isValid: true,
    },
    anio_grad_bec: { regex: /^\d{4,4}$/, isValid: true },
    prom_sec_bec: { regex: /^(100(\.0+)?|[1-9]?\d(\.\d+)?)$/, isValid: true },
    trab_col_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    ///3. Proceso de Formación en Educación Superior
    institucion: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    carrera: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },

    ciudad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    direccion: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    nom_pad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    nom_mad: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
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
    ///1. Información Datos Personales
    nombre: true,
    apellido: true,
    ci_bec: true,
    exp_ci_bec: true,
    edad_bec: true,
    nacio_bec: true,
    serv_mil_bec: true,
    celular: true,
    email: true,
    dir_bec: true,
    ///2. Formación Primaria y Secundaria
    inst_bec: true,
    anio_grad_bec: true,
    prom_sec_bec: true,
    trab_col_bec: true,
    ///3. Proceso de Formación en Educación Superior
    institucion: true,
    carrera: true,
    ciudad: true,
    direccion: true,
    nom_pad: true,
    facultad: true,
    tipo_inst: true,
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
    setData((prevState) => ({ ...prevState, [name]: value }));

    const isValidValue = validation[name].regex.test(value);
    setIsValid((prevState) => ({ ...prevState, [name]: isValidValue }));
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
    f.append("nombre", data.nombre);
    f.append("apellido", data.apellido);
    f.append("email", data.email);
    f.append("carrera", data.carrera);
    f.append("celular", data.celular);
    f.append("ci_bec", data.ci_bec);
    f.append("facultad", data.facultad);
    f.append("tipo_inst", data.tipo_inst);
    f.append("tipo_carr", data.tipo_carr);
    f.append("carr_dep", data.carr_dep);
    f.append("prov_bec", data.prov_bec);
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
  return (
    <div id="main_content">
      <div className="tra">
        <div className="tra title-form">
          <h2 className>Registro Becario</h2>
        </div>
        <Form className="frm">
          {/* Personal Information */}
          <h2>1. Información Datos Personales</h2>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Nombres:</Label>
                <Input
                  name="nombre"
                  type="text"
                  onChange={handleChange}
                  value={data.nombre}
                />
                {!isValid.nombre && (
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
                  name="apellido"
                  type="text"
                  onChange={handleChange}
                  value={data.apellido}
                />
                {!isValid.apellido && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>ID Usuario:</Label>
                <Input
                  disabled
                  name="id_bec"
                  type="text"
                  // onChange={handleChange}
                  value={data.id_bec}
                />
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Cédula Identidad:</Label>
                <Input
                  name="ci_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.ci_bec}
                />
                {!isValid.ci_bec && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Expedido:</Label>
                <Input
                  name="exp_ci_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.exp_ci_bec}
                />
                {!isValid.exp_ci_bec && (
                  <span style={{ color: "red" }}>Deben ser solo letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Fecha Nacimiento:</Label>
                <Input
                  name="fec_nac_bec"
                  type="date"
                  onChange={handleChange}
                  value={data.fec_nac_bec}
                />
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Edad:</Label>
                <Input
                  name="edad_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.edad_bec}
                />
                {!isValid.edad_bec && (
                  <span style={{ color: "red" }}>Edad no válida</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Nacionalidad:</Label>
                <Input
                  name="nacio_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.nacio_bec}
                />
                {!isValid.nacio_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Año Serv. Militar:</Label>
                <Input
                  name="serv_mil_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.serv_mil_bec}
                />
                {!isValid.serv_mil_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={2}>
              <FormGroup>
                <Label>Celular:</Label>
                <Input
                  name="celular"
                  type="number"
                  onChange={handleChange}
                  value={data.celular}
                />
                {!isValid.celular && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Correo:</Label>
                <Input
                  name="email"
                  type="text"
                  onChange={handleChange}
                  value={data.email}
                />
                {!isValid.email && (
                  <span style={{ color: "red" }}>Correo no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={8}>
              <FormGroup>
                <Label>Dirección Actual:</Label>
                <Input
                  name="dir_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.dir_bec}
                />
                {!isValid.dir_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 50 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          {/* Educational Center Details */}
          <h2>2. Formación Primaria y Secundaria</h2>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>Institución Educativa:</Label>
                <Input
                  name="inst_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.inst_bec}
                />
                {!isValid.inst_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Tipo Institución:</Label>
                <Input
                  name="tip_inst_bec"
                  type="select"
                  onChange={handleChange}
                  value={data.tip_inst_bec}
                >
                  <option value="">Seleccionar</option>{" "}
                  {/* Opción por defecto */}
                  <option value="Público">Público</option>
                  <option value="Particular">Particular</option>
                  <option value="Convenio">Convenio</option>
                </Input>
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>¿En que año te graduaste del colegio?:</Label>
                <Input
                  name="anio_grad_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.anio_grad_bec}
                />
                {!isValid.anio_grad_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>
                  ¿Cuál es el promedio de calificaciones que obtuviste en 6to.
                  de secundaria?:
                </Label>
                <Input
                  name="prom_sec_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.prom_sec_bec}
                />
                {!isValid.prom_sec_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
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
                  name="trab_col_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.trab_col_bec}
                />
                {!isValid.trab_col_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          {/* Educational Center Details */}
          <h2>3. Proceso de Formación en Educación Superior</h2>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>Institución de Educación Superior:</Label>
                <Input
                  name="ciudad"
                  type="text"
                  onChange={handleChange}
                  value={data.ciudad}
                />
                {!isValid.ciudad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Dirección de la Institución:</Label>
                <Input
                  name="direccion"
                  type="text"
                  onChange={handleChange}
                  value={data.direccion}
                />
                {!isValid.direccion && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 40 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Tipo de Institución:</Label>
                <Input
                  name="anio"
                  type="text"
                  onChange={handleChange}
                  value={data.anio}
                />
                {!isValid.anio && (
                  <span style={{ color: "red" }}>Formato año no válido</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>
                  Si es una Institución Particular, ¿cuánto paga mensualmente?:
                </Label>
                <Input
                  name="sem_carr"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_carr}
                />
                {!isValid.sem_carr && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Año de ingreso a la Institución: :</Label>
                <Input
                  name="sem_ing"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ing}
                />
                {!isValid.sem_ing && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Nº de Matricula:</Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Carrera:</Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Semestre/ año que cursa:</Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={3}>
              <FormGroup>
                <Label>Promedio semestral o anual de tu estudio:</Label>
                <Table>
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
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                      <td>
                        <Input
                          name="sem_ult"
                          type="text"
                          onChange={handleChange}
                          value={data.sem_ult}
                        />
                        {!isValid.sem_ult && (
                          <span style={{ color: "red" }}>
                            Máximo hasta 8 letras
                          </span>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>¿Por qué decidio estudiar esa carrera?:</Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={5}>
              <FormGroup>
                <Label>
                  ¿Quién/es o cómo han sido cubierto sus gastos de estudio hasta
                  el momento?:
                </Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>
                  ¿Cuántos semestres o años de estudio es la carrera?:
                </Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Turno de Estudio:</Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Distancia de casa a la Institución de estudio:</Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>
                  ¿Por qué medio se traslada a la Institucion donde estudia?:
                </Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={5}>
              <FormGroup>
                <Label>
                  Si tiene un cuarto alquilado a causa de su estudio, ¿cuánto
                  paga mensulamente?:
                </Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>¿Otras actividades fuera del estudio?:</Label>
                <Input
                  name="sem_ult"
                  type="text"
                  onChange={handleChange}
                  value={data.sem_ult}
                />
                {!isValid.sem_ult && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          {/* Parent Information */}
          <h2>4. Datos de la Familia</h2>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Apellidos y Nombre(s) del Padre:</Label>
                <Input
                  name="nom_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.nom_pad}
                />
                {!isValid.nom_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={1}>
              <FormGroup>
                <Label>Edad:</Label>
                <Input
                  name="ci_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.ci_pad}
                />
                {!isValid.ci_pad && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
            <Col md={1}>
              <FormGroup>
                <Label>N° de Celular:</Label>
                <Input
                  name="tel_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.tel_pad}
                />
                {!isValid.tel_pad && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Profesión:</Label>
                <Input
                  name="ocu_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.ocu_pad}
                />
                {!isValid.ocu_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Institución de Trabajo:</Label>
                <Input
                  name="ciu_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.ciu_pad}
                />
                {!isValid.ciu_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Actividad/es que realiza:</Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>¿Cuántas horas al día trabaja?:</Label>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>
                  ¿Con cuánto de ingreso económico mensual sostiene a la
                  familia?:
                </Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Apellidos y Nombre(s) de la Madre:</Label>
                <Input
                  name="nom_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.nom_pad}
                />
                {!isValid.nom_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={1}>
              <FormGroup>
                <Label>Edad:</Label>
                <Input
                  name="ci_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.ci_pad}
                />
                {!isValid.ci_pad && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
            <Col md={1}>
              <FormGroup>
                <Label>N° de Celular:</Label>
                <Input
                  name="tel_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.tel_pad}
                />
                {!isValid.tel_pad && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Profesión:</Label>
                <Input
                  name="ocu_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.ocu_pad}
                />
                {!isValid.ocu_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Institución de Trabajo:</Label>
                <Input
                  name="ciu_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.ciu_pad}
                />
                {!isValid.ciu_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Actividad/es que realiza:</Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>¿Cuántas horas al día trabaja?:</Label>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>
                  ¿Con cuánto de ingreso económico mensual sostiene a la
                  familia?:
                </Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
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
                <Label>¿Dónde viven actualmente sus padres?:</Label>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>¿Con quién/es vive actualmente usted?:</Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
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
                  Y si vive solo/a, lejos de su familia describa, ¿en qué
                  condiciones vive usted y por qué?:
                </Label>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>¿Su familia tiene casa propia?:</Label>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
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
                  Si la respuesta es NO: ¿Su familia y usted viven en un cuarto
                  o casa en alquiler?:
                </Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>¿Cuánto paga mensualmente por el cuarto o casa?:</Label>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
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
                  ¿Alguien de su familia recibió la ayuda de la Fundación
                  Quakera para la Educación en Bolivia?:
                </Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>¿Quién fue o quiénes fueron?:</Label>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Nº Total de Hermanos/as:</Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Nº Mujeres: :</Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Nº Varones:</Label>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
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
                <Label>Apellidos y Nombre(s) de los hermanos::</Label>
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>Actividad que realiza (especificar):</Label>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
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
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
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
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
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
                <Input
                  name="prov_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.prov_pad}
                />
                {!isValid.prov_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Input
                  name="loc_pad"
                  type="text"
                  onChange={handleChange}
                  value={data.loc_pad}
                />
                {!isValid.loc_pad && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          {/* Beca Information */}
          <h2>5. Datos de su congregación</h2>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Iglesia Nacional::</Label>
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
            <Col md={4}>
              <FormGroup>
                <Label>Junta Mensual:</Label>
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
            <Col md={4}>
              <FormGroup>
                <Label>Congregación Dependiente::</Label>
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
          <Button
            className="btn btn-success"
            size="lg"
            onClick={() => peticionPut()}
            disabled={
              ///1. Información Datos Personales
              !isValid.nombre ||
              !isValid.apellido ||
              !isValid.ci_bec ||
              !isValid.exp_ci_bec ||
              !isValid.edad_bec ||
              !isValid.nacio_bec ||
              !isValid.serv_mil_bec ||
              !isValid.celular ||
              !isValid.email ||
              !isValid.dir_bec ||
              ///2. Formación Primaria y Secundaria
              !isValid.inst_bec ||
              !isValid.anio_grad_bec ||
              !isValid.prom_sec_bec ||
              !isValid.trab_col_bec ||
              ///3. Proceso de Formación en Educación Superior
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
            }
          >
            Modificar
          </Button>
        </Form>
      </div>
    </div>
  );
}

export default RegComp;
