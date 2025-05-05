import React, { useState } from "react";
import {
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Container,
  Row,
  Col,
} from "reactstrap";
import { FaUser, FaCheck } from "react-icons/fa"; // Importa los íconos que necesitas
import Swal from "sweetalert2";
import axios from "axios"; // Importa Axios
import "./Registro.scss"; // Asegúrate de que la ruta sea correcta

const RegPost = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    //1. Información Personal
    nombre_post: "",
    apellido_post: "",
    fec_bec_post: "",
    exp_bec_post: "",
    servmil_post: "",
    celular_post: "",
    ci_bec_post: "",
    nacion_post: "",
    email_post: "",
    dir_post: "",

    // 2. Formación Primaria y Secundaria
    inst_post: "",
    tipcol_post: "",
    gradcol_post: "",
    prom_post: "",
    trab_post: "",

    // 3. Proceso de Formación en Educación Superior
    instsup_post: "",
    dirinst_post: "",
    tipinst_post: "",
    paginst_post: "",
    anioing_post: "",
    matri_post: "",
    carr_post: "",
    semcurs_post: "",
    prom1_post: "",
    prom2_post: "",
    prom3_post: "",
    prom4_post: "",
    promA1_post: "",
    promA2_post: "",
    xqcarr_post: "",
    gast_post: "",
    semanio_post: "",
    turnstu_post: "",
    diststu_post: "",
    xqmedio_post: "",
    cuartpag_post: "",
    otract_post: "",

    // 4. Datos de la Familia
    nomp_post: "", // Nombre del padre
    edadp_post: "", // Edad del padre
    celp_post: "", // Celular del padre
    profp_post: "", // Profesión del padre
    trabp_post: "", // Trabajo del padre
    actp_post: "", // Actividad del padre
    htrabp_post: "", // Horas de trabajo del padre
    ingp_post: "", // Ingreso del padre

    nomm_post: "", // Nombre de la madre
    edadm_post: "", // Edad de la madre
    celm_post: "", // Celular de la madre
    profm_post: "", // Profesión de la madre
    trabm_post: "", // Trabajo de la madre
    actm_post: "", // Actividad de la madre
    htrabm_post: "", // Horas de trabajo de la madre
    ingm_post: "", // Ingreso de la madre

    dirpm_post: "", // Dirección del padre
    vivepm_post: "", // Vive con el padre (Sí/No)
    casapm_post: "", // Casa propia del padre (Sí/No)
    alqpm_post: "", // Alquiler del padre (Sí/No)
    pagalq_post: "", // Pago alquiler del padre
    ayubec_post: "", // Ayuda beca del padre (Sí/No)
    quienbec_post: "", // Quien recibe la beca
    herm_post: "", // Número de hermanos
    hermm_post: "", // Número de hermanas
    hermv_post: "", // Número de hermanos vivos
    herm1: "",
    herm2: "",
    herm3: "",
    herm4: "",
    acther1: "",
    acther2: "",
    acther3: "",
    acther4: "",

    // 5. Datos de la congregación
    igle_post: "", // Iglesia nacional
    junmen_post: "", // Junta mensual
    congdep_post: "", // Congregación dependiente
    nompast_post: "", // Apellidos y nombre(s) del Pastor
    celpast_post: "", // N° Celular del Pastor
    pregI1_post: "", // Con quiénes de su familia se congrega
    pregI2_post: "", // Desde cuándo se congrega y por qué
    pregI3_post: "", // Describa su participación actual en la Iglesia
  });
  // Definir un objeto de validación con patrones de expresiones regulares y estados de validación iniciales
  const validation = {
    //1. Información Personal
    nombre_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    apellido_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    ci_bec_post: { regex: /^\d{6,12}$/, isValid: true },
    exp_bec_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    nacion_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    servmil_post: { regex: /^\d{4,4}$/, isValid: true },
    celular_post: { regex: /^\d{8,12}$/, isValid: true },
    email_post: {
      regex:
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      isValid: false,
    },
    dir_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    // 2. Formación Primaria y Secundaria
    inst_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,20}$/,
      isValid: true,
    },
    gradcol_post: { regex: /^\d{4,4}$/, isValid: true },
    prom_post: { regex: /^(100(\.0+)?|[1-9]?\d(\.\d+)?)$/, isValid: true },
    trab_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    // 3. Proceso de Formación en Educación Superior
    instsup_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,40}$/,
      isValid: true,
    },
    dirinst_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,60}$/,
      isValid: true,
    },
    anioing_post: { regex: /^\d{4,4}$/, isValid: true },
    matri_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,20}$/,
      isValid: true,
    },
    carr_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    semcurs_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,15}$/,
      isValid: true,
    },
    prom1_post: { regex: /^(100(\.0+)?|[1-9]?\d(\.\d+)?)$/, isValid: true },
    prom2_post: { regex: /^(100(\.0+)?|[1-9]?\d(\.\d+)?)$/, isValid: true },
    prom3_post: { regex: /^(100(\.0+)?|[1-9]?\d(\.\d+)?)$/, isValid: true },
    prom4_post: { regex: /^(100(\.0+)?|[1-9]?\d(\.\d+)?)$/, isValid: true },
    promA1_post: { regex: /^(100(\.0+)?|[1-9]?\d(\.\d+)?)$/, isValid: true },
    promA2_post: { regex: /^(100(\.0+)?|[1-9]?\d(\.\d+)?)$/, isValid: true },
    xqcarr_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    gast_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,80}$/,
      isValid: true,
    },
    semanio_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,20}$/,
      isValid: true,
    },
    diststu_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,20}$/,
      isValid: true,
    },
    xqmedio_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    cuartpag_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,20}$/,
      isValid: true,
    },
    otract_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    // 4. Datos de la Familia
    nomp_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    edadp_post: { regex: /^(1[01]?[0-9]|[1-9]?[0-9])$/, isValid: true },
    celp_post: { regex: /^\d{8,12}$/, isValid: true },
    profp_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,50}$/,
      isValid: true,
    },
    trabp_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,40}$/,
      isValid: true,
    },
    actp_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    htrabp_post: { regex: /^(24|[0-1]?[0-9])$/, isValid: true },
    ingp_post: { regex: /^\d{1,5}$/, isValid: true },
    nomm_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    edadm_post: { regex: /^(1[01]?[0-9]|[1-9]?[0-9])$/, isValid: true },
    celm_post: { regex: /^\d{8,12}$/, isValid: true },
    profm_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,50}$/,
      isValid: true,
    },
    trabm_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,40}$/,
      isValid: true,
    },
    actm_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    htrabm_post: { regex: /^(24|[0-1]?[0-9])$/, isValid: true },
    ingm_post: { regex: /^\d{1,5}$/, isValid: true },
    dirpm_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,50}$/,
      isValid: true,
    },
    vivepm_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    pagalq_post: { regex: /^\d{1,5}$/, isValid: true },
    quienbec_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    herm_post: { regex: /^(15|[0-1]?[0-9])$/, isValid: true },
    hermm_post: { regex: /^(15|[0-1]?[0-9])$/, isValid: true },
    hermv_post: { regex: /^(15|[0-1]?[0-9])$/, isValid: true },
    herm1: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    acther1: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    herm2: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    acther2: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    herm3: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    acther3: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    herm4: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    acther4: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    // 5. Datos de la congregación
    igle_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    junmen_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    congdep_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    nompast_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    celpast_post: { regex: /^\d{8,12}$/, isValid: true },
    pregI1_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    pregI2_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    pregI3_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
  };
  const [isValid, setIsValid] = useState({
    //1. Información Personal
    nombre_post: true,
    apellido_post: true,
    ci_bec_post: true,
    exp_bec_post: true,
    nacion_post: true,
    servmil_post: true,
    fec_bec_post: true,
    celular_post: true,
    email_post: true,
    dir_post: true,
    // 2. Formación Primaria y Secundaria
    inst_post: true,
    gradcol_post: true,
    prom_post: true,
    trab_post: true,
    // 3. Proceso de Formación en Educación Superior
    instsup_post: true,
    dirinst_post: true,
    anioing_post: true,
    matri_post: true,
    carr_post: true,
    semcurs_post: true,
    prom1_post: true,
    prom2_post: true,
    prom3_post: true,
    prom4_post: true,
    promA1_post: true,
    promA2_post: true,
    xqcarr_post: true,
    gast_post: true,
    semanio_post: true,
    diststu_post: true,
    xqmedio_post: true,
    cuartpag_post: true,
    otract_post: true,
    // 4. Datos de la Familia 34 var
    nomp_post: true,
    edadp_post: true,
    celp_post: true,
    profp_post: true,
    trabp_post: true,
    actp_post: true,
    htrabp_post: true,
    ingp_post: true,

    nomm_post: true,
    edadm_post: true,
    celm_post: true,
    profm_post: true,
    trabm_post: true,
    actm_post: true,
    htrabm_post: true,
    ingm_post: true,

    dirpm_post: true,
    vivepm_post: true,
    pagalq_post: true,
    quienbec_post: true,
    herm_post: true,
    hermm_post: true,
    hermv_post: true,
    herm1: true,
    herm2: true,
    herm3: true,
    herm4: true,
    acther1: true,
    acther2: true,
    acther3: true,
    acther4: true,
    // 5. Datos de la congregación
    igle_post: true,
    junmen_post: true,
    congdep_post: true,
    nompast_post: true,
    celpast_post: true,
    pregI1_post: true,
    pregI2_post: true,
    pregI3_post: true,
  });

  // Manejo de cambios en los campos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Validación especial para el campo de fecha
    if (name === "fec_bec_post") {
      const date = new Date(value);
      const today = new Date();

      // Validar si la fecha es válida y no está en el futuro
      const isValidValue = !isNaN(date.getTime()) && date <= today;
      setIsValid((prevState) => ({ ...prevState, [name]: isValidValue }));

      // Si deseas manejar el mensaje de error también, puedes hacerlo aquí
      if (!isValidValue) {
        setErrorMessage(
          date > today
            ? "La fecha no puede ser en el futuro"
            : "Fecha no válida"
        );
      } else {
        setErrorMessage(""); // Restablecer mensaje de error si es válido
      }
    } else {
      // Usar regex para otros campos según su validación específica
      const isValidValue = validation[name]?.regex.test(value) ?? true;
      setIsValid((prevState) => ({ ...prevState, [name]: isValidValue }));
    }
  };

  const steps = [
    {
      title: "Paso 1",
      content: (
        <>
          <Label for="nombre_post">INFORMACION DE DATOS PERSONALES:</Label>
          <Input
            type="file"
            className="form-control"
            accept="archivo_foto/*"
            onChange={(e) => setImagenP(e.target.files[0])}
            multiple
          />
          <FormGroup>
            <Label for="nombre_post" className="sr-only">
              Nombre(s):
            </Label>
            <Input
              type="text"
              name="nombre_post"
              placeholder="Nombre postulante"
              id="nombre_post"
              value={formData.nombre_post}
              onChange={handleChange}
            />
            {!isValid.nombre_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="apellido_post" className="sr-only">
              Apellido(s):
            </Label>
            <Input
              type="text"
              name="apellido_post"
              placeholder="Ubicación del Inmueble"
              id="apellido_post"
              value={formData.apellido_post}
              onChange={handleChange}
            />
            {!isValid.apellido_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ci_bec_post" className="sr-only">
              Nº Carnet de Identidad:
            </Label>
            <Input
              type="number"
              name="ci_bec_post"
              placeholder="Número CI"
              id="ci_bec_post"
              value={formData.ci_bec_post}
              onChange={handleChange}
            />
            {!isValid.ci_bec_post && (
              <span style={{ color: "red" }}>Deben ser solo números</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="exp_bec_post" className="sr-only">
              Expedido:
            </Label>
            <Input
              type="text"
              name="exp_bec_post"
              placeholder="Expedido en..."
              id="exp_bec_post"
              value={formData.exp_bec_post}
              onChange={handleChange}
            />
            {!isValid.exp_bec_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="fec_bec_post" className="sr-only">
              Fecha de Nacimiento:
            </Label>
            <Input
              type="date"
              name="fec_bec_post"
              placeholder="Nacimiento"
              id="fec_bec_post"
              value={formData.fec_bec_post}
              onChange={handleChange}
            />
            {!isValid.fec_bec_post && (
              <span style={{ color: "red" }}>{errorMessage}</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="nacion_post" className="sr-only">
              Nacionalidad:
            </Label>
            <Input
              type="text"
              name="nacion_post"
              placeholder="Nacionalidad"
              id="nacion_post"
              value={formData.nacion_post}
              onChange={handleChange}
            />
            {!isValid.nacion_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="servmil_post" className="sr-only">
              Año que prestó su Servicio Militar:
            </Label>
            <Input
              type="number"
              name="servmil_post"
              placeholder="Año servicio"
              id="servmil_post"
              value={formData.servmil_post}
              onChange={handleChange}
            />
            {!isValid.servmil_post && (
              <span style={{ color: "red" }}>Formato año no válido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="celular_post" className="sr-only">
              Nº de Celular:
            </Label>
            <Input
              type="tel" // Cambiado de "text" a "tel"
              name="celular_post"
              placeholder="Número celular"
              id="celular_post"
              value={formData.celular_post}
              onChange={handleChange}
            />
            {!isValid.celular_post && (
              <span style={{ color: "red" }}>Número celular no válido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="email_post" className="sr-only">
              Correo Electrónico:
            </Label>
            <Input
              type="email"
              name="email_post"
              placeholder="Email"
              id="email_post"
              value={formData.email_post}
              onChange={handleChange}
            />
            {!isValid.email_post && (
              <span style={{ color: "red" }}>Correo no válido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="dir_post" className="sr-only">
              Dirección (donde vive actualmente):
            </Label>
            <Input
              type="text"
              name="dir_post"
              placeholder="Ubicación del domicilio"
              id="dir_post"
              value={formData.dir_post}
              onChange={handleChange}
            />
            {!isValid.dir_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 60 letras y espacios
              </span>
            )}
          </FormGroup>
        </>
      ),
    },
    {
      title: "Paso 2",
      content: (
        <>
          <FormGroup>
            <Label for="inst_post" className="sr-only">
              Institución Educativa:
            </Label>
            <Input
              type="text"
              name="inst_post"
              placeholder="Colegio"
              id="inst_post"
              value={formData.inst_post}
              onChange={handleChange}
            />
            {!isValid.inst_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="tipcol_post">Tipo:</Label>
            <Input
              type="select"
              name="tipcol_post"
              id="tipcol_post"
              value={formData.tipcol_post}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option> {/* Opción por defecto */}
              <option value="publico">Público</option>
              <option value="convenio">Convenio</option>
              <option value="particular">Particular</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="gradcol_post" className="sr-only">
              ¿En qué año te graduaste del colegio?
            </Label>
            <Input
              type="number"
              name="gradcol_post"
              placeholder="Año promoción"
              id="gradcol_post"
              value={formData.gradcol_post}
              onChange={handleChange}
            />
            {!isValid.gradcol_post && (
              <span style={{ color: "red" }}>Año no válido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="prom_post" className="sr-only">
              ¿Cuál es el promedio de calificaciones que obtuviste en 6to. de
              secudaria?
            </Label>
            <Input
              type="number"
              name="prom_post"
              placeholder="Promedio"
              id="prom_post"
              value={formData.prom_post}
              onChange={handleChange}
            />
            {!isValid.prom_post && (
              <span style={{ color: "red" }}>Formato no válido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="trab_post" className="sr-only">
              Despues de graduarte de colegio, ¿qué actividades realizaste?
              (estudios o trabajos)
            </Label>
            <Input
              type="text"
              name="trab_post"
              placeholder="Estudios o trabajos"
              id="trab_post"
              value={formData.trab_post}
              onChange={handleChange}
            />
            {!isValid.trab_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 60 letras y espacios
              </span>
            )}
          </FormGroup>
        </>
      ),
    },
    {
      title: "Paso 3",
      content: (
        <>
          <FormGroup>
            <Label for="instsup_post" className="sr-only">
              Institución de Educación Superior:
            </Label>
            <Input
              type="text"
              name="instsup_post"
              placeholder="Nombre Institución"
              id="instsup_post"
              value={formData.instsup_post}
              onChange={handleChange}
            />
            {!isValid.instsup_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="dirinst_post" className="sr-only">
              Dirección de la Institución:
            </Label>
            <Input
              type="text"
              name="dirinst_post"
              placeholder="Ubicación institución"
              id="dirinst_post"
              value={formData.dirinst_post}
              onChange={handleChange}
            />
            {!isValid.dirinst_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 60 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="tipinst_post">Tipo de Institución:</Label>
            <Input
              type="select"
              name="tipinst_post"
              id="tipinst_post"
              value={formData.tipinst_post}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option> {/* Opción por defecto */}
              <option value="publico">Público</option>
              <option value="particular">Particular</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="paginst_post" className="sr-only">
              Si es una Institución Particular, ¿cuánto paga mensualmente?:
            </Label>
            <Input
              type="number"
              name="paginst_post"
              placeholder="Ingresar monto"
              id="paginst_post"
              value={formData.paginst_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="anioing_post" className="sr-only">
              Año de ingreso a la Institución:
            </Label>
            <Input
              type="number"
              name="anioing_post"
              placeholder="Ingresar año"
              id="anioing_post"
              value={formData.anioing_post}
              onChange={handleChange}
            />
            {!isValid.anioing_post && (
              <span style={{ color: "red" }}>Año no válido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="matri_post" className="sr-only">
              Nº de Matricula:
            </Label>
            <Input
              type="text"
              name="matri_post"
              placeholder="Ingresar código"
              id="matri_post"
              value={formData.matri_post}
              onChange={handleChange}
            />
            {!isValid.matri_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="carr_post" className="sr-only">
              Carrera:
            </Label>
            <Input
              type="text"
              name="carr_post"
              placeholder="Escribe..."
              id="carr_post"
              value={formData.carr_post}
              onChange={handleChange}
            />
            {!isValid.carr_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 30 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="semcurs_post" className="sr-only">
              Semestre/ año que cursa:
            </Label>
            <Input
              type="text"
              name="semcurs_post"
              placeholder="Escribe..."
              id="semcurs_post"
              value={formData.semcurs_post}
              onChange={handleChange}
            />
            {!isValid.semcurs_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 15 letras y espacios
              </span>
            )}
          </FormGroup>

          <table>
            <thead>
              <tr>
                <th>SEMESTRE</th>
                <th>PROMEDIO</th>
                <th>AÑO</th>
                <th>PROMEDIO</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="prom1_post"
                      id="prom1_post"
                      placeholder="Nota..."
                      value={formData.prom1_post}
                      onChange={handleChange}
                    />
                    {!isValid.prom1_post && (
                      <span style={{ color: "red" }}>Formato no válido</span>
                    )}
                  </FormGroup>
                </td>
                <td>1°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="promA1_post"
                      id="promA1_post"
                      placeholder="Nota..."
                      value={formData.promA1_post}
                      onChange={handleChange}
                    />
                    {!isValid.promA1_post && (
                      <span style={{ color: "red" }}>Formato no válido</span>
                    )}
                  </FormGroup>
                </td>
              </tr>
              <tr>
                <td>2°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="prom2_post"
                      id="prom2_post"
                      placeholder="Nota..."
                      value={formData.prom2_post}
                      onChange={handleChange}
                    />
                    {!isValid.prom2_post && (
                      <span style={{ color: "red" }}>Formato no válido</span>
                    )}
                  </FormGroup>
                </td>
                <td>2°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="promA2_post"
                      id="promA2_post"
                      placeholder="Nota..."
                      value={formData.promA2_post}
                      onChange={handleChange}
                    />
                    {!isValid.promA2_post && (
                      <span style={{ color: "red" }}>Formato no válido</span>
                    )}
                  </FormGroup>
                </td>
              </tr>
              <tr>
                <td>3°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="prom3_post"
                      id="prom3_post"
                      placeholder="Nota..."
                      value={formData.prom3_post}
                      onChange={handleChange}
                    />
                    {!isValid.prom3_post && (
                      <span style={{ color: "red" }}>Formato no válido</span>
                    )}
                  </FormGroup>
                </td>
              </tr>
              <tr>
                <td>4°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="prom4_post"
                      id="prom4_post"
                      placeholder="Nota..."
                      value={formData.prom4_post}
                      onChange={handleChange}
                    />
                    {!isValid.prom4_post && (
                      <span style={{ color: "red" }}>Formato no válido</span>
                    )}
                  </FormGroup>
                </td>
              </tr>
            </tbody>
          </table>
          <FormGroup>
            <Label for="xqcarr_post" className="sr-only">
              ¿Por qué decidio estudiar esa carrera?
            </Label>
            <Input
              type="text"
              name="xqcarr_post"
              placeholder="Escribe..."
              id="xqcarr_post"
              value={formData.xqcarr_post}
              onChange={handleChange}
            />
            {!isValid.xqcarr_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 60 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="gast_post" className="sr-only">
              ¿Quién/es o cómo han sido cubierto sus gastos de estudio hasta el
              momento?
            </Label>
            <Input
              type="text"
              name="gast_post"
              placeholder="Escribe..."
              id="gast_post"
              value={formData.gast_post}
              onChange={handleChange}
            />
            {!isValid.gast_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 60 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="semanio_post" className="sr-only">
              ¿Cuántos semestres o años de estudio es la carrera?
            </Label>
            <Input
              type="text"
              name="semanio_post"
              placeholder="Escribe..."
              id="semanio_post"
              value={formData.semanio_post}
              onChange={handleChange}
            />
            {!isValid.semanio_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="turnstu_post">Turno de Estudio:</Label>
            <Input
              type="select"
              name="turnstu_post"
              id="turnstu_post"
              value={formData.turnstu_post}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option> {/* Opción por defecto */}
              <option value="mañana">Mañana</option>
              <option value="tarde">Tarde</option>
              <option value="noche">Noche</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="diststu_post" className="sr-only">
              Distancia de casa a la Institución de estudio:
            </Label>
            <Input
              type="text"
              name="diststu_post"
              placeholder="Escribe..."
              id="diststu_post"
              value={formData.diststu_post}
              onChange={handleChange}
            />
            {!isValid.diststu_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="xqmedio_post" className="sr-only">
              ¿Por qué medio se traslada a la Institucion donde estudia?
            </Label>
            <Input
              type="text"
              name="xqmedio_post"
              placeholder="Escribe..."
              id="xqmedio_post"
              value={formData.xqmedio_post}
              onChange={handleChange}
            />
            {!isValid.xqmedio_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="cuartpag_post" className="sr-only">
              Si tiene un cuarto alquilado a causa de su estudio, ¿cuánto paga
              mensulamente?
            </Label>
            <Input
              type="text"
              name="cuartpag_post"
              placeholder="Escribe..."
              id="cuartpag_post"
              value={formData.cuartpag_post}
              onChange={handleChange}
            />
            {!isValid.cuartpag_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="otract_post" className="sr-only">
              ¿Qué otras actividades realizas fuera de tu estudio? (detallar)
            </Label>
            <Input
              type="text"
              name="otract_post"
              placeholder="Escribe..."
              id="otract_post"
              value={formData.otract_post}
              onChange={handleChange}
            />
            {!isValid.otract_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
        </>
      ),
    },
    {
      title: "Paso 4",
      content: (
        <>
          <FormGroup>
            <Label for="nomp_post" className="sr-only">
              Apellidos y Nombre(s) del Padre:
            </Label>
            <Input
              type="text"
              name="nomp_post"
              placeholder="Escribe..."
              id="nomp_post"
              value={formData.nomp_post}
              onChange={handleChange}
            />
            {!isValid.nomp_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="edadp_post" className="sr-only">
              Edad:
            </Label>
            <Input
              type="number"
              name="edadp_post"
              placeholder="Escribe en números..."
              id="edadp_post"
              value={formData.edadp_post}
              onChange={handleChange}
            />
            {!isValid.edadp_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="celp_post" className="sr-only">
              Nº de celular:
            </Label>
            <Input
              type="number"
              name="celp_post"
              placeholder="Escribe..."
              id="celp_post"
              value={formData.celp_post}
              onChange={handleChange}
            />
            {!isValid.celp_post && (
              <span style={{ color: "red" }}>Número celular no válido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="profp_post" className="sr-only">
              Profesión:
            </Label>
            <Input
              type="text"
              name="profp_post"
              placeholder="Escribe..."
              id="profp_post"
              value={formData.profp_post}
              onChange={handleChange}
            />
            {!isValid.profp_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="trabp_post" className="sr-only">
              Institución de Trabajo:
            </Label>
            <Input
              type="text"
              name="trabp_post"
              placeholder="Escribe..."
              id="trabp_post"
              value={formData.trabp_post}
              onChange={handleChange}
            />
            {!isValid.trabp_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="actp_post" className="sr-only">
              Actividad/es que realiza:
            </Label>
            <Input
              type="text"
              name="actp_post"
              placeholder="Escribe..."
              id="actp_post"
              value={formData.actp_post}
              onChange={handleChange}
            />
            {!isValid.actp_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="htrabp_post" className="sr-only">
              ¿Cuántas horas al día trabaja?
            </Label>
            <Input
              type="number"
              name="htrabp_post"
              placeholder="Escribe..."
              id="htrabp_post"
              value={formData.htrabp_post}
              onChange={handleChange}
            />
            {!isValid.htrabp_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ingp_post" className="sr-only">
              ¿Con cuánto de ingreso económico mensual sostiene a la familia?
            </Label>
            <Input
              type="number"
              name="ingp_post"
              placeholder="Monto bs..."
              id="ingp_post"
              value={formData.ingp_post}
              onChange={handleChange}
            />
            {!isValid.ingp_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="nomm_post" className="sr-only">
              Apellidos y Nombre(s) de la Madre:
            </Label>
            <Input
              type="text"
              name="nomm_post"
              placeholder="Escribe..."
              id="nomm_post"
              value={formData.nomm_post}
              onChange={handleChange}
            />
            {!isValid.nomm_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="edadm_post" className="sr-only">
              Edad:
            </Label>
            <Input
              type="number"
              name="edadm_post"
              placeholder="Escribe en números..."
              id="edadm_post"
              value={formData.edadm_post}
              onChange={handleChange}
            />
            {!isValid.edadm_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="celm_post" className="sr-only">
              Nº de celular:
            </Label>
            <Input
              type="number"
              name="celm_post"
              placeholder="Escribe..."
              id="celm_post"
              value={formData.celm_post}
              onChange={handleChange}
            />
            {!isValid.celm_post && (
              <span style={{ color: "red" }}>Número celular no válido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="profm_post" className="sr-only">
              Profesión:
            </Label>
            <Input
              type="text"
              name="profm_post"
              placeholder="Escribe..."
              id="profm_post"
              value={formData.profm_post}
              onChange={handleChange}
            />
            {!isValid.profm_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="trabm_post" className="sr-only">
              Institución de Trabajo:
            </Label>
            <Input
              type="text"
              name="trabm_post"
              placeholder="Escribe..."
              id="trabm_post"
              value={formData.trabm_post}
              onChange={handleChange}
            />
            {!isValid.trabm_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="actm_post" className="sr-only">
              Actividad/es que realiza:
            </Label>
            <Input
              type="text"
              name="actm_post"
              placeholder="Escribe..."
              id="actm_post"
              value={formData.actm_post}
              onChange={handleChange}
            />
            {!isValid.actm_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="htrabm_post" className="sr-only">
              ¿Cuántas horas al día trabaja?
            </Label>
            <Input
              type="number"
              name="htrabm_post"
              placeholder="Escribe..."
              id="htrabm_post"
              value={formData.htrabm_post}
              onChange={handleChange}
            />
            {!isValid.htrabm_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ingm_post" className="sr-only">
              ¿Con cuánto de ingreso económico mensual sostiene a la familia?
            </Label>
            <Input
              type="number"
              name="ingm_post"
              placeholder="Monto bs..."
              id="ingm_post"
              value={formData.ingm_post}
              onChange={handleChange}
            />
            {!isValid.ingm_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="dirpm_post" className="sr-only">
              ¿Dónde viven actualmente sus padres?
            </Label>
            <Input
              type="text"
              name="dirpm_post"
              placeholder="Escribe..."
              id="dirpm_post"
              value={formData.dirpm_post}
              onChange={handleChange}
            />
            {!isValid.dirpm_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="vivepm_post" className="sr-only">
              ¿Con quién/es vive actualmente usted?
            </Label>
            <Input
              type="text"
              name="vivepm_post"
              placeholder="Escribe..."
              id="vivepm_post"
              value={formData.vivepm_post}
              onChange={handleChange}
            />
            {!isValid.vivepm_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 30 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="casapm_post">
              Y si vive solo/a, lejos de su familia describa, ¿en qué
              condiciones vive usted y por qué? <br></br>¿Su familia tiene casa
              propia?
            </Label>
            <Input
              type="select"
              name="casapm_post"
              id="casapm_post"
              value={formData.casapm_post}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option> {/* Opción por defecto */}
              <option value="publico">Si</option>
              <option value="convenio">No</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="alqpm_post">
              Si la respuesta es NO: <br></br>¿Su familia y usted viven en un
              cuarto o casa en alquiler?
            </Label>
            <Input
              type="select"
              name="alqpm_post"
              id="alqpm_post"
              value={formData.alqpm_post}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option> {/* Opción por defecto */}
              <option value="publico">Si</option>
              <option value="convenio">No</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="pagalq_post" className="sr-only">
              ¿Cuánto paga mensualmente por el cuarto o casa?
            </Label>
            <Input
              type="number"
              name="pagalq_post"
              placeholder="Escribe..."
              id="pagalq_post"
              value={formData.pagalq_post}
              onChange={handleChange}
            />
            {!isValid.pagalq_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ayubec_post" className="sr-only">
              ¿Alguien de su familia recibió la ayuda de la Fundación Quakera
              para la Educación en Bolivia?
            </Label>
            <Input
              type="select"
              name="ayubec_post"
              placeholder="Escribe..."
              id="ayubec_post"
              value={formData.ayubec_post}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option> {/* Opción por defecto */}
              <option value="publico">Si</option>
              <option value="convenio">No</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="quienbec_post" className="sr-only">
              ¿Quién fue o quiénes fueron?
            </Label>
            <Input
              type="text"
              name="quienbec_post"
              placeholder="Escribe..."
              id="quienbec_post"
              value={formData.quienbec_post}
              onChange={handleChange}
            />
            {!isValid.quienbec_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 30 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="herm_post" className="sr-only">
              Nº Total de Hermanos/as:
            </Label>
            <Input
              type="number"
              name="herm_post"
              placeholder="Escribe..."
              id="herm_post"
              value={formData.herm_post}
              onChange={handleChange}
            />
            {!isValid.herm_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="hermm_post" className="sr-only">
              Nº Mujeres:
            </Label>
            <Input
              type="number"
              name="hermm_post"
              placeholder="Escribe..."
              id="hermm_post"
              value={formData.hermm_post}
              onChange={handleChange}
            />
            {!isValid.hermm_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="hermv_post" className="sr-only">
              Nº Varones:
            </Label>
            <Input
              type="number"
              name="hermv_post"
              placeholder="Escribe..."
              id="hermv_post"
              value={formData.hermv_post}
              onChange={handleChange}
            />
            {!isValid.hermv_post && (
              <span style={{ color: "red" }}>Formato inválido</span>
            )}
          </FormGroup>
          <table>
            <thead>
              <tr>
                <th>N°</th>
                <th>Apellidos y Nombre(s) de los hermanos</th>
                <th>Actividad que realiza (especificar)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="herm1"
                      id="herm1"
                      placeholder="Nombre completo..."
                      value={formData.herm1}
                      onChange={handleChange}
                    />
                    {!isValid.herm1 && (
                      <span style={{ color: "red" }}>
                        El texto debe tener como máximo 30 letras y espacios
                      </span>
                    )}
                  </FormGroup>
                </td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="acther1"
                      id="acther1"
                      placeholder="Actividad..."
                      value={formData.acther1}
                      onChange={handleChange}
                    />
                    {!isValid.acther1 && (
                      <span style={{ color: "red" }}>
                        El texto debe tener como máximo 40 letras y espacios
                      </span>
                    )}
                  </FormGroup>
                </td>
              </tr>
              <tr>
                <td>2°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="herm2"
                      id="herm2"
                      placeholder="Nombre completo..."
                      value={formData.herm2}
                      onChange={handleChange}
                    />
                    {!isValid.herm2 && (
                      <span style={{ color: "red" }}>
                        El texto debe tener como máximo 30 letras y espacios
                      </span>
                    )}
                  </FormGroup>
                </td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="acther2"
                      id="acther2"
                      placeholder="Actividad..."
                      value={formData.acther2}
                      onChange={handleChange}
                    />
                    {!isValid.acther2 && (
                      <span style={{ color: "red" }}>
                        El texto debe tener como máximo 40 letras y espacios
                      </span>
                    )}
                  </FormGroup>
                </td>
              </tr>
              <tr>
                <td>3°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="herm3"
                      id="herm3"
                      placeholder="Nombre completo..."
                      value={formData.herm3}
                      onChange={handleChange}
                    />
                    {!isValid.herm3 && (
                      <span style={{ color: "red" }}>
                        El texto debe tener como máximo 30 letras y espacios
                      </span>
                    )}
                  </FormGroup>
                </td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="acther3"
                      id="acther3"
                      placeholder="Actividad..."
                      value={formData.acther3}
                      onChange={handleChange}
                    />
                    {!isValid.acther3 && (
                      <span style={{ color: "red" }}>
                        El texto debe tener como máximo 40 letras y espacios
                      </span>
                    )}
                  </FormGroup>
                </td>
              </tr>
              <tr>
                <td>4°</td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="herm4"
                      id="herm4"
                      placeholder="Nombre completo..."
                      value={formData.herm4}
                      onChange={handleChange}
                    />
                    {!isValid.herm4 && (
                      <span style={{ color: "red" }}>
                        El texto debe tener como máximo 30 letras y espacios
                      </span>
                    )}
                  </FormGroup>
                </td>
                <td>
                  <FormGroup>
                    <Input
                      type="text"
                      name="acther4"
                      id="acther4"
                      placeholder="Actividad..."
                      value={formData.acther4}
                      onChange={handleChange}
                    />
                    {!isValid.acther4 && (
                      <span style={{ color: "red" }}>
                        El texto debe tener como máximo 40 letras y espacios
                      </span>
                    )}
                  </FormGroup>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      title: "Paso 5",
      content: (
        <>
          <FormGroup>
            <Label for="igle_post" className="sr-only">
              Iglesia Nacional:
            </Label>
            <Input
              type="text"
              name="igle_post"
              placeholder="Escribe..."
              id="igle_post"
              value={formData.igle_post}
              onChange={handleChange}
            />
            {!isValid.igle_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="junmen_post" className="sr-only">
              Junta Mensual:
            </Label>
            <Input
              type="text"
              name="junmen_post"
              placeholder="Escribe..."
              id="junmen_post"
              value={formData.junmen_post}
              onChange={handleChange}
            />
            {!isValid.junmen_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="congdep_post" className="sr-only">
              Congregación Dependiente:
            </Label>
            <Input
              type="text"
              name="congdep_post"
              placeholder="Escribe..."
              id="congdep_post"
              value={formData.congdep_post}
              onChange={handleChange}
            />
            {!isValid.congdep_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="nompast_post" className="sr-only">
              Apellidos y nombre(s) del Pastor:
            </Label>
            <Input
              type="text"
              name="nompast_post"
              placeholder="Escribe..."
              id="nompast_post"
              value={formData.nompast_post}
              onChange={handleChange}
            />
            {!isValid.nompast_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="celpast_post" className="sr-only">
              Nº de Celular:
            </Label>
            <Input
              type="text"
              name="celpast_post"
              placeholder="Escribe..."
              id="celpast_post"
              value={formData.celpast_post}
              onChange={handleChange}
            />
            {!isValid.celpast_post && (
              <span style={{ color: "red" }}>Número celular no válido</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="pregI1_post" className="sr-only">
              ¿Con quiénes de su familia se congrega?
            </Label>
            <Input
              type="text"
              name="pregI1_post"
              placeholder="Nombres o ninguno"
              id="pregI1_post"
              value={formData.pregI1_post}
              onChange={handleChange}
            />
            {!isValid.pregI1_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 40 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="pregI2_post" className="sr-only">
              ¿Desde cuándo se congrega y por qué?
            </Label>
            <Input
              type="text"
              name="pregI2_post"
              placeholder="Escribe..."
              id="pregI2_post"
              value={formData.pregI2_post}
              onChange={handleChange}
            />
            {!isValid.otract_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 60 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="pregI3_post" className="sr-only">
              Describa su participación actual en la Iglesia:
            </Label>
            <Input
              type="text"
              name="pregI3_post"
              placeholder="Escribe..."
              id="pregI3_post"
              value={formData.pregI3_post}
              onChange={handleChange}
            />
            {!isValid.pregI3_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 30 letras y espacios
              </span>
            )}
          </FormGroup>
        </>
      ),
    },
  ];

  // Navegar al siguiente paso
  const nextStep = () => {
    setCurrentStep((prevStep) => Math.min(prevStep + 1, steps.length - 1));
  };

  // Navegar al paso anterior
  const prevStep = () => {
    setCurrentStep((prevStep) => Math.max(prevStep - 1, 0));
  };

  // Manejo del envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación simple
    if (
      //1. Información Personal
      !formData.nombre_post ||
      !formData.apellido_post ||
      !formData.fec_bec_post ||
      !formData.exp_bec_post ||
      !formData.servmil_post ||
      !formData.celular_post ||
      !formData.ci_bec_post ||
      !formData.nacion_post ||
      !formData.email_post ||
      !formData.dir_post ||
      // 2. Formación Primaria y Secundaria
      !formData.inst_post ||
      !formData.tipcol_post ||
      !formData.gradcol_post ||
      !formData.prom_post ||
      !formData.trab_post ||
      // 3. Proceso de Formación en Educación Superior
      !formData.instsup_post ||
      !formData.dirinst_post ||
      !formData.tipinst_post ||
      !formData.paginst_post ||
      !formData.anioing_post ||
      !formData.matri_post ||
      !formData.carr_post ||
      !formData.semcurs_post ||
      !formData.prom1_post ||
      !formData.prom2_post ||
      !formData.prom3_post ||
      !formData.prom4_post ||
      !formData.promA1_post ||
      !formData.promA2_post ||
      !formData.xqcarr_post ||
      !formData.gast_post ||
      !formData.semanio_post ||
      !formData.turnstu_post ||
      !formData.diststu_post ||
      !formData.xqmedio_post ||
      !formData.cuartpag_post ||
      !formData.otract_post ||
      // 4. Datos de la Familia
      !formData.nomp_post ||
      !formData.edadp_post ||
      !formData.celp_post ||
      !formData.profp_post ||
      !formData.trabp_post ||
      !formData.actp_post ||
      !formData.htrabp_post ||
      !formData.ingp_post ||
      !formData.nomm_post ||
      !formData.edadm_post ||
      !formData.celm_post ||
      !formData.profm_post ||
      !formData.trabm_post ||
      !formData.actm_post ||
      !formData.htrabm_post ||
      !formData.ingm_post ||
      !formData.dirpm_post ||
      !formData.vivepm_post ||
      !formData.casapm_post ||
      !formData.alqpm_post ||
      !formData.pagalq_post ||
      !formData.ayubec_post ||
      !formData.quienbec_post ||
      !formData.herm_post ||
      !formData.hermm_post ||
      !formData.hermv_post ||
      !formData.herm1 ||
      !formData.herm2 ||
      !formData.herm3 ||
      !formData.herm4 ||
      !formData.acther1 ||
      !formData.acther2 ||
      !formData.acther3 ||
      !formData.acther4 ||
      // 5. Datos de la congregación
      !formData.igle_post ||
      !formData.junmen_post ||
      !formData.congdep_post ||
      !formData.nompast_post ||
      !formData.celpast_post ||
      !formData.pregI1_post ||
      !formData.pregI2_post ||
      !formData.pregI3_post
    ) {
      // alert("Por favor, completa todos los campos requeridos.");
      mostrarAlertaT();
      return;
    }

    try {
      const response = await axios.post(
        "https://bqef-bo.com/api/Post/regPost.php",
        formData
      );
      console.log(response.data); // Maneja la respuesta de la API
      // alert("Información guardada");
      mostrarAlertaE();
      // Opcional: Reiniciar el formulario o redirigir al usuario
      setFormData({
        //1. Información Personal
        nombre_post: "",
        apellido_post: "",
        fec_bec_post: "",
        exp_bec_post: "",
        servmil_post: "",
        celular_post: "",
        ci_bec_post: "",
        nacion_post: "",
        email_post: "",
        dir_post: "",

        // 2. Formación Primaria y Secundaria
        inst_post: "",
        tipcol_post: "",
        gradcol_post: "",
        prom_post: "",
        trab_post: "",

        // 3. Proceso de Formación en Educación Superior
        instsup_post: "",
        dirinst_post: "",
        tipinst_post: "",
        paginst_post: "",
        anioing_post: "",
        matri_post: "",
        carr_post: "",
        semcurs_post: "",
        prom1_post: "",
        prom2_post: "",
        prom3_post: "",
        prom4_post: "",
        promA1_post: "",
        promA2_post: "",
        xqcarr_post: "",
        gast_post: "",
        semanio_post: "",
        turnstu_post: "",
        diststu_post: "",
        xqmedio_post: "",
        cuartpag_post: "",
        otract_post: "",

        // 4. Datos de la Familia
        nomp_post: "", // Nombre del padre
        edadp_post: "", // Edad del padre
        celp_post: "", // Celular del padre
        profp_post: "", // Profesión del padre
        trabp_post: "", // Trabajo del padre
        actp_post: "", // Actividad del padre
        htrabp_post: "", // Horas de trabajo del padre
        ingp_post: "", // Ingreso del padre

        nomm_post: "", // Nombre de la madre
        edadm_post: "", // Edad de la madre
        celm_post: "", // Celular de la madre
        profm_post: "", // Profesión de la madre
        trabm_post: "", // Trabajo de la madre
        actm_post: "", // Actividad de la madre
        htrabm_post: "", // Horas de trabajo de la madre
        ingm_post: "", // Ingreso de la madre

        dirpm_post: "", // Dirección del padre
        vivepm_post: "", // Vive con el padre (Sí/No)
        casapm_post: "", // Casa propia del padre (Sí/No)
        alqpm_post: "", // Alquiler del padre (Sí/No)
        pagalq_post: "", // Pago alquiler del padre
        ayubec_post: "", // Ayuda beca del padre (Sí/No)
        quienbec_post: "", // Quien recibe la beca
        herm_post: "", // Número de hermanos
        hermm_post: "", // Número de hermanas
        hermv_post: "", // Número de hermanos vivos
        herm1: "",
        herm2: "",
        herm3: "",
        herm4: "",
        acther1: "",
        acther2: "",
        acther3: "",
        acther4: "",

        // 5. Datos de la congregación
        igle_post: "", // Iglesia nacional
        junmen_post: "", // Junta mensual
        congdep_post: "", // Congregación dependiente
        nompast_post: "", // Apellidos y nombre(s) del Pastor
        celpast_post: "", // N° Celular del Pastor
        pregI1_post: "", // Con quiénes de su familia se congrega
        pregI2_post: "", // Desde cuándo se congrega y por qué
        pregI3_post: "", // Describa su participación actual en la Iglesia
      });
      setCurrentStep(0); // Reiniciar al primer paso
    } catch (error) {
      console.error("Error al enviar los datos:", error);
      // alert("Hubo un error al guardar la información");
      mostrarAlertaD();
    }
  };
  ////Alertas
  const mostrarAlertaD = () => {
    Swal.fire({
      confirmButtonColor: "#dc3545",
      title: "Error",
      text: "Hubo un error al guardar la información",
      timer: 5000,
      icon: "danger",
    });
  };
  const mostrarAlertaT = () => {
    Swal.fire({
      confirmButtonColor: "#ffc107",
      title: "Advertencia",
      text: "Por favor, completa todos los campos requeridos.",
      timer: 5000,
      icon: "warning",
    });
  };
  const mostrarAlertaE = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Éxito!",
      text: "Información guardada",
      timer: 5000,
      icon: "success",
    });
  };
  return (
    <Container className="top-content">
      <Row>
        <Col
          xs="12" // Ocupa el 100% en pantallas extra pequeñas
          sm="10" // Ocupa el 10% en pantallas pequeñas
          md="8" // Ocupa el 66.67% en pantallas medianas
          lg="12" // Ocupa el 50% en pantallas grandes
          className=""
        >
          <Form onSubmit={handleSubmit} className="f1">
            <div className="tra title-form" style={{ borderRadius: "5px" }}>
              <h2 className>{steps[currentStep].title}</h2>
            </div>
            <div className="f1-steps">
              <div className="f1-progress">
                <div
                  className="f1-progress-line"
                  style={{
                    width: `${(currentStep + 1) * (100 / steps.length)}%`,
                  }}
                ></div>
              </div>
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`f1-step ${currentStep === index ? "active" : ""}`}
                >
                  <div className="f1-step-icon">
                    {index === 0 && <FaUser />}
                    {index === 1 && <FaUser />}
                    {index === 2 && <FaUser />}
                    {index === 3 && <FaUser />}
                    {index === 4 && <FaCheck />}
                  </div>
                  <p>{step.title}</p>
                </div>
              ))}
            </div>

            {/* Contenido del paso actual */}
            <div>
              {steps[currentStep].content}
              <div className="f1-buttons">
                {currentStep > 0 && (
                  <Button type="button" color="danger" onClick={prevStep}>
                    Atrás
                  </Button>
                )}
                <>&emsp;</>
                {currentStep < steps.length - 1 ? (
                  <Button
                    type="button"
                    color="primary"
                    onClick={nextStep}
                    disabled={
                      //1. Información Personal
                      !isValid.nombre_post ||
                      !isValid.apellido_post ||
                      !isValid.ci_bec_post ||
                      !isValid.exp_bec_post ||
                      !isValid.nacion_post ||
                      !isValid.servmil_post ||
                      !isValid.fec_bec_post ||
                      !isValid.celular_post ||
                      !isValid.email_post ||
                      !isValid.dir_post ||
                      // 2. Formación Primaria y Sec ||
                      !isValid.inst_post ||
                      !isValid.gradcol_post ||
                      !isValid.prom_post ||
                      !isValid.trab_post ||
                      // 3. Proceso de Formación en Educación Superior
                      !isValid.instsup_post ||
                      !isValid.dirinst_post ||
                      !isValid.anioing_post ||
                      !isValid.matri_post ||
                      !isValid.carr_post ||
                      !isValid.semcurs_post ||
                      !isValid.prom1_post ||
                      !isValid.prom2_post ||
                      !isValid.prom3_post ||
                      !isValid.prom4_post ||
                      !isValid.promA1_post ||
                      !isValid.promA2_post ||
                      !isValid.xqcarr_post ||
                      !isValid.gast_post ||
                      !isValid.semanio_post ||
                      !isValid.diststu_post ||
                      !isValid.xqmedio_post ||
                      !isValid.cuartpag_post ||
                      !isValid.otract_post ||
                      //4. Datos de la Familia
                      !isValid.nomp_post ||
                      !isValid.edadp_post ||
                      !isValid.celp_post ||
                      !isValid.profp_post ||
                      !isValid.trabp_post ||
                      !isValid.actp_post ||
                      !isValid.htrabp_post ||
                      !isValid.ingp_post ||
                      !isValid.nomm_post ||
                      !isValid.edadm_post ||
                      !isValid.celm_post ||
                      !isValid.profm_post ||
                      !isValid.trabm_post ||
                      !isValid.actm_post ||
                      !isValid.htrabm_post ||
                      !isValid.ingm_post ||
                      !isValid.dirpm_post ||
                      !isValid.vivepm_post ||
                      !isValid.pagalq_post ||
                      !isValid.quienbec_post ||
                      !isValid.herm_post ||
                      !isValid.hermm_post ||
                      !isValid.hermv_post ||
                      !isValid.herm1 ||
                      !isValid.herm2 ||
                      !isValid.herm3 ||
                      !isValid.herm4 ||
                      !isValid.acther1 ||
                      !isValid.acther2 ||
                      !isValid.acther3 ||
                      !isValid.acther4 ||
                      // 5. Datos de la congregación
                      !isValid.igle_post ||
                      !isValid.junmen_post ||
                      !isValid.congdep_post ||
                      !isValid.nompast_post ||
                      !isValid.celpast_post ||
                      !isValid.pregI1_post ||
                      !isValid.pregI2_post ||
                      !isValid.pregI3_post
                    }
                  >
                    Siguiente
                  </Button>
                ) : (
                  <Button type="submit" color="success">
                    Guardar Información
                  </Button>
                )}
              </div>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default RegPost;
