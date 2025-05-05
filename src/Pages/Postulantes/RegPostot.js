import React, { useState } from "react";
import {
  Container,
  Form,
  Row,
  Col,
  FormGroup,
  Label,
  Input,
  Button,
  Card,
  CardBody,
  CardHeader,
  Alert,
} from "reactstrap";
import axios from "axios";

const RegPost = () => {
  const [formData, setFormData] = useState({
    // Datos personales
    nombre_post: "",
    apellido_post: "",
    ci_bec_post: "",
    exp_bec_post: "",
    fec_bec_post: "",
    nacion_post: "",
    servmil_post: "",
    celular_post: "",
    email_post: "",
    dir_post: "",
    // Información académica
    inst_post: "",
    tipcol_post: "",
    gradcol_post: "",
    prom_post: "",
    semcurs_post: "",
    prom1_post: "",
    promA1_post: "",
    prom2_post: "",
    promA2_post: "",
    prom3_post: "",
    prom4_post: "",
    xqcarr_post: "",
    gast_post: "",
    semanio_post: "",
    turnstu_post: "",
    diststu_post: "",
    xqmedio_post: "",
    cuartpag_post: "",
    otract_post: "",
    nomp_post: "",
    edadp_post: "",
    celp_post: "",
    profp_post: "",
    trabp_post: "",
    actp_post: "",
    htrabp_post: "",
    ingp_post: "",
    nomm_post: "",
    edadm_post: "",
    celm_post: "",
    profm_post: "",
    trabm_post: "",
    actm_post: "",
    htrabm_post: "",
    ingm_post: "",
    dirpm_post: "",
    vivepm_post: "",
    casapm_post: "",
    pagalq_post: "",
    ayubec_post: "",
    quienbec_post: "",
    herm_post: "",
    hermm_post: "",
    hermv_post: "",
    herm1: "",
    herm2: "",
    herm3: "",
    herm4: "",
    acther1: "",
    acther2: "",
    acther3: "",
    acther4: "",
    igle_post: "",
    junmen_post: "",
    congdep_post: "",
    nompast_post: "",
    celpast_post: "",
    pregI1_post: "",
    pregI2_post: "",
    pregI3_post: "",
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const validateField = (name, value) => {
    let errorMsg = "";

    switch (name) {
      case "nombre_post":
        if (value && !/^[a-zA-Z]{1,50}$/.test(value)) {
          errorMsg = "Solo se permiten letras y hasta 50 caracteres.";
        }
        break;
      case "apellido_post":
        if (value && !/^[a-zA-Z]{1,50}$/.test(value)) {
          errorMsg = "Solo se permiten letras y hasta 50 caracteres.";
        }
        break;
      case "nacion_post":
      case "servmil_post":
      case "dir_post":
      case "inst_post":
      case "tipcol_post":
      case "gradcol_post":
      case "xqcarr_post":
      case "nomp_post":
      case "nomm_post":
      case "herm_post":
      case "herm1":
      case "herm2":
      case "herm3":
      case "herm4":
      case "igle_post":
      case "junmen_post":
      case "congdep_post":
      case "nompast_post":
      case "pregI1_post":
      case "pregI2_post":
      case "pregI3_post":
        if (!value.trim()) errorMsg = "Este campo es obligatorio.";
        break;

      case "email_post":
        if (!value.trim()) errorMsg = "El email es obligatorio.";
        else if (!/\S+@\S+\.\S+/.test(value))
          errorMsg = "El email no es válido.";
        break;

      case "fec_bec_post":
        if (value && isNaN(Date.parse(value))) errorMsg = "Fecha no válida.";
        break;
      case "celp_post":
      case "celm_post":
      case "celular_post":
        if (value && !/^\d{8,10}$/.test(value)) {
          errorMsg =
            "El celular debe contener solo números y tener entre 8 y 10 dígitos.";
        }
        break;

      case "prom_post":
      case "prom1_post":
      case "promA1_post":
      case "prom2_post":
      case "promA2_post":
      case "prom3_post":
      case "prom4_post":
        if (value && (isNaN(value) || value < 0 || value > 100)) {
          errorMsg = "El promedio debe ser un número entre 0 y 100.";
        }
        break;
      case "gast_post":
      case "semanio_post":
      case "edadp_post":
      case "edadm_post":
      case "htrabp_post":
      case "htrabm_post":
      case "ingp_post":
      case "ingm_post":
        if (value && isNaN(value)) errorMsg = "Debe ser un número.";
        break;

      // Añade más validaciones según necesites
      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar todos los campos antes de enviar
    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key]);
    });

    // Verificar si hay errores
    if (Object.values(errors).some((msg) => msg)) {
      setErrorMsg("Por favor, corrige los errores en el formulario.");
      setSuccessMsg("");
      return;
    }

    try {
      const url = "https://bqef-bo.com/api/Post/regPost.php"; // reemplaza con tu endpoint PHP
      await axios.post(url, formData);
      setSuccessMsg("Formulario enviado con éxito.");
      setErrorMsg("");
    } catch (err) {
      setErrorMsg("Error al enviar los datos.");
      setSuccessMsg("");
    }
  };

  const renderError = (field) =>
    errors[field] && <div className="text-danger">{errors[field]}</div>;

  return (
    <Container className="my-4" style={{ maxWidth: "1200px" }}>
      <h1 className="text-center mb-4">
        Formulario Completo con Validaciones en Tiempo Real
      </h1>

      {successMsg && <Alert color="success">{successMsg}</Alert>}
      {errorMsg && <Alert color="danger">{errorMsg}</Alert>}

      <Card>
        <CardHeader className="bg-primary text-white">
          <h4 className="mb-0">Datos Personales y Académicos</h4>
        </CardHeader>
        <CardBody>
          <Form onSubmit={handleSubmit} noValidate>
            {/* Datos Personales */}
            <h5 className="mb-3">Datos Personales</h5>
            {/* Nombre y Apellido */}
            <Row form>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>Nombre</Label>
                  <Input
                    type="text"
                    name="nombre_post"
                    value={formData.nombre_post}
                    onChange={handleChange}
                    invalid={!!errors.nombre_post}
                  />
                  {renderError("nombre_post")}
                </FormGroup>
              </Col>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>Apellido</Label>
                  <Input
                    type="text"
                    name="apellido_post"
                    value={formData.apellido_post}
                    onChange={handleChange}
                    invalid={!!errors.apellido_post}
                  />
                  {renderError("apellido_post")}
                </FormGroup>
              </Col>
            </Row>
            {/* CI, Exp, Fecha */}
            <Row form>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>CI Bec</Label>
                  <Input
                    type="text"
                    name="ci_bec_post"
                    value={formData.ci_bec_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Exp Bec</Label>
                  <Input
                    type="text"
                    name="exp_bec_post"
                    value={formData.exp_bec_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Fecha Bec</Label>
                  <Input
                    type="date"
                    name="fec_bec_post"
                    value={formData.fec_bec_post}
                    onChange={handleChange}
                    invalid={!!errors.fec_bec_post}
                  />
                  {renderError("fec_bec_post")}
                </FormGroup>
              </Col>
            </Row>
            {/* Nacion y Servicio */}
            <Row form>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>Nación</Label>
                  <Input
                    type="text"
                    name="nacion_post"
                    value={formData.nacion_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>Servicio Militar</Label>
                  <Input
                    type="text"
                    name="servmil_post"
                    value={formData.servmil_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Celular y email */}
            <Row form>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>Celular</Label>
                  <Input
                    type="number"
                    name="celular_post"
                    value={formData.celular_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    name="email_post"
                    value={formData.email_post}
                    onChange={handleChange}
                    invalid={!!errors.email_post}
                  />
                  {renderError("email_post")}
                </FormGroup>
              </Col>
            </Row>
            {/* Dirección */}
            <FormGroup className="mb-3">
              <Label>Dirección</Label>
              <Input
                type="text"
                name="dir_post"
                value={formData.dir_post}
                onChange={handleChange}
              />
            </FormGroup>

            {/* Sección: Información Académica */}
            <h5 className="mb-3 mt-4">Información Académica</h5>
            <FormGroup className="mb-3">
              <Label>Institución</Label>
              <Input
                type="text"
                name="inst_post"
                value={formData.inst_post}
                onChange={handleChange}
              />
            </FormGroup>
            {/* Tip Colegio, Grad Colegio, Promedio Colegio */}
            <Row form>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Tipo Colegio</Label>
                  <Input
                    type="text"
                    name="tipcol_post"
                    value={formData.tipcol_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Grado Colegio</Label>
                  <Input
                    type="text"
                    name="gradcol_post"
                    value={formData.gradcol_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Promedio Colegio</Label>
                  <Input
                    type="text"
                    name="prom_post"
                    value={formData.prom_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Semestre, Promedios, Carrera */}
            <Row form>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Semestre cursado</Label>
                  <Input
                    type="text"
                    name="semcurs_post"
                    value={formData.semcurs_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Promedio 1</Label>
                  <Input
                    type="text"
                    name="prom1_post"
                    value={formData.prom1_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Promedio A1</Label>
                  <Input
                    type="text"
                    name="promA1_post"
                    value={formData.promA1_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Promedio 2</Label>
                  <Input
                    type="text"
                    name="prom2_post"
                    value={formData.prom2_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Promedios adicionales */}
            <Row form>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Promedio A2</Label>
                  <Input
                    type="text"
                    name="promA2_post"
                    value={formData.promA2_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Promedio 3</Label>
                  <Input
                    type="text"
                    name="prom3_post"
                    value={formData.prom3_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Promedio 4</Label>
                  <Input
                    type="number"
                    name="prom4_post"
                    value={formData.prom4_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>¿Qué carrera?</Label>
                  <Input
                    type="text"
                    name="xqcarr_post"
                    value={formData.xqcarr_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Gasto, Semestre año */}
            <Row form>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>Gasto mensual</Label>
                  <Input
                    type="text"
                    name="gast_post"
                    value={formData.gast_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>Semestre Año</Label>
                  <Input
                    type="text"
                    name="semanio_post"
                    value={formData.semanio_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Otros campos: turno, distrito, medio */}
            <Row form>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Turno de estudio</Label>
                  <Input
                    type="text"
                    name="turnstu_post"
                    value={formData.turnstu_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Distrito de estudio</Label>
                  <Input
                    type="text"
                    name="diststu_post"
                    value={formData.diststu_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>¿Por qué medio estudias?</Label>
                  <Input
                    type="text"
                    name="xqmedio_post"
                    value={formData.xqmedio_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Cuarto pagó y otros */}
            <Row form>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>¿Cuarto pagó?</Label>
                  <Input
                    type="text"
                    name="cuartpag_post"
                    value={formData.cuartpag_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={6} className="mb-3">
                <FormGroup>
                  <Label>Otros</Label>
                  <Input
                    type="text"
                    name="otract_post"
                    value={formData.otract_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>

            {/* Datos familiares */}
            <h5 className="mb-3 mt-4">Datos Familiares</h5>
            <FormGroup>
              <Label>Nombre del padre</Label>
              <Input
                type="text"
                name="nomp_post"
                value={formData.nomp_post}
                onChange={handleChange}
              />
            </FormGroup>
            <Row form>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Edad del padre</Label>
                  <Input
                    type="number"
                    name="edadp_post"
                    value={formData.edadp_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Celular</Label>
                  <Input
                    type="number"
                    name="celp_post"
                    value={formData.celp_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Profesión</Label>
                  <Input
                    type="text"
                    name="profp_post"
                    value={formData.profp_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Trabajo y actividad del padre */}
            <Row form>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>¿Trabaja?</Label>
                  <Input
                    type="text"
                    name="trabp_post"
                    value={formData.trabp_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Act. laboral</Label>
                  <Input
                    type="text"
                    name="actp_post"
                    value={formData.actp_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Horas trabajadas</Label>
                  <Input
                    type="text"
                    name="htrabp_post"
                    value={formData.htrabp_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Ingreso mensual del padre */}
            <Row form>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Ingreso mensual</Label>
                  <Input
                    type="text"
                    name="ingp_post"
                    value={formData.ingp_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>

            {/* Datos de la madre */}
            <h5 className="mb-3 mt-4">Datos de la madre</h5>
            <FormGroup>
              <Label>Nombre de la madre</Label>
              <Input
                type="text"
                name="nomm_post"
                value={formData.nomm_post}
                onChange={handleChange}
              />
            </FormGroup>
            <Row form>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Edad de la madre</Label>
                  <Input
                    type="text"
                    name="edadm_post"
                    value={formData.edadm_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Celular</Label>
                  <Input
                    type="number"
                    name="celm_post"
                    value={formData.celm_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Profesión</Label>
                  <Input
                    type="text"
                    name="profm_post"
                    value={formData.profm_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Trabajo y actividad de la madre */}
            <Row form>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>¿Trabaja?</Label>
                  <Input
                    type="text"
                    name="trabm_post"
                    value={formData.trabm_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Act. laboral</Label>
                  <Input
                    type="text"
                    name="actm_post"
                    value={formData.actm_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Horas trabajadas</Label>
                  <Input
                    type="text"
                    name="htrabm_post"
                    value={formData.htrabm_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Ingreso mensual madre */}
            <Row form>
              <Col md={4} className="mb-3">
                <FormGroup>
                  <Label>Ingreso mensual</Label>
                  <Input
                    type="text"
                    name="ingm_post"
                    value={formData.ingm_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>

            {/* Domicilio */}
            <h5 className="mb-3 mt-4">Domicilio</h5>
            <FormGroup>
              <Label>Dirección de domicilio</Label>
              <Input
                type="text"
                name="dirpm_post"
                value={formData.dirpm_post}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>¿Vive con los padres?</Label>
              <Input
                type="text"
                name="vivepm_post"
                value={formData.vivepm_post}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>¿Casa propia?</Label>
              <Input
                type="text"
                name="casapm_post"
                value={formData.casapm_post}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>¿Pagaste alquiler?</Label>
              <Input
                type="text"
                name="pagalq_post"
                value={formData.pagalq_post}
                onChange={handleChange}
              />
            </FormGroup>

            {/* Situación socioeconómica */}
            <h5 className="mb-3 mt-4">Situación Socioeconómica</h5>
            <FormGroup>
              <Label>Ayuda beca</Label>
              <Input
                type="text"
                name="ayubec_post"
                value={formData.ayubec_post}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>¿Quién te ayuda con la beca?</Label>
              <Input
                type="text"
                name="quienbec_post"
                value={formData.quienbec_post}
                onChange={handleChange}
              />
            </FormGroup>

            {/* Hermanos y hermanastros */}
            <h5 className="mb-3 mt-4">Hermanos y Hermanastros</h5>
            <FormGroup>
              <Label>Hermano(s)</Label>
              <Input
                type="text"
                name="herm_post"
                value={formData.herm_post}
                onChange={handleChange}
              />
            </FormGroup>
            <Row form>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Hermano menor</Label>
                  <Input
                    type="text"
                    name="hermm_post"
                    value={formData.hermm_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Hermano mayor</Label>
                  <Input
                    type="text"
                    name="hermv_post"
                    value={formData.hermv_post}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Hermano 1</Label>
                  <Input
                    type="text"
                    name="herm1"
                    value={formData.herm1}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Hermano 2</Label>
                  <Input
                    type="text"
                    name="herm2"
                    value={formData.herm2}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Hermano 3 y 4 */}
            <Row form>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Hermano 3</Label>
                  <Input
                    type="text"
                    name="herm3"
                    value={formData.herm3}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Hermano 4</Label>
                  <Input
                    type="text"
                    name="herm4"
                    value={formData.herm4}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>
            {/* Actividades hermanos */}
            <h5 className="mb-3 mt-4">Actividades de los hermanos</h5>
            <Row form>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Actividad hermano 1</Label>
                  <Input
                    type="text"
                    name="acther1"
                    value={formData.acther1}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Actividad hermano 2</Label>
                  <Input
                    type="text"
                    name="acther2"
                    value={formData.acther2}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Actividad hermano 3</Label>
                  <Input
                    type="text"
                    name="acther3"
                    value={formData.acther3}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={3} className="mb-3">
                <FormGroup>
                  <Label>Actividad hermano 4</Label>
                  <Input
                    type="text"
                    name="acther4"
                    value={formData.acther4}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>

            {/* Iglesias y comunidad */}
            <h5 className="mb-3 mt-4">Religión y comunidad</h5>
            <FormGroup>
              <Label>Iglesia</Label>
              <Input
                type="text"
                name="igle_post"
                value={formData.igle_post}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>Junta de vecinos</Label>
              <Input
                type="text"
                name="junmen_post"
                value={formData.junmen_post}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>Congreso de la comunidad</Label>
              <Input
                type="text"
                name="congdep_post"
                value={formData.congdep_post}
                onChange={handleChange}
              />
            </FormGroup>

            {/* Preguntas */}
            <h5 className="mb-3 mt-4">Preguntas</h5>
            <FormGroup>
              <Label>Pregunta 1</Label>
              <Input
                type="text"
                name="pregI1_post"
                value={formData.pregI1_post}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>Pregunta 2</Label>
              <Input
                type="text"
                name="pregI2_post"
                value={formData.pregI2_post}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>Pregunta 3</Label>
              <Input
                type="text"
                name="pregI3_post"
                value={formData.pregI3_post}
                onChange={handleChange}
              />
            </FormGroup>

            {/* Pastor / Líder religioso */}
            <h5 className="mb-3 mt-4">Pastor / Líder religioso</h5>
            <FormGroup>
              <Label>Nombre del pastor</Label>
              <Input
                type="text"
                name="nopast_post"
                value={formData.nopast_post}
                onChange={handleChange}
              />
            </FormGroup>
            <FormGroup>
              <Label>Celular del pastor</Label>
              <Input
                type="text"
                name="celpast_post"
                value={formData.celpast_post}
                onChange={handleChange}
              />
            </FormGroup>

            {/* Botón */}
            <div className="text-center mt-4">
              <Button color="primary" size="lg" type="submit">
                Enviar
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </Container>
  );
};

export default RegPost;
