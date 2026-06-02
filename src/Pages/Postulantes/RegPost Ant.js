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
    imagen_post: null,
    nombre_post: "",
    apellido_post: "",
    ci_bec_post: "",
    // 2. Formación Academica
    reg_estud_post: "",
    instsup_post: "",
    fac_inst_post: "",
    dirinst_post: "",
    totsemanio_post: "",
    semanioing_post: "",
    tipinst_post: "",
    tipcarr_post: "",
    depainst_post: "",
    provinst_post: "",
    locainst_post: "",
    carr_post: "",
    semcurs_post: "",
    // 3. Datos de los padres
    nom_pad_post: "",
    ci_pad_post: "",
    tel_pad_post: "",
    ciu_pad_post: "",
    prov_pad_post: "",
    loc_pad_post: "",
    ocu_pad_post: "",
    nom_mad_post: "",
    ci_mad_post: "",
    tel_mad_post: "",
    ciu_mad_post: "",
    prov_mad_post: "",
    loc_mad_post: "",
    ocu_mad_post: "",
    // 4. Datos de becas
    bec_sino_post: "",
    tipo_bec_post: "",
    lug_bec_post: "",
    // Preguntas
    preg_cinco_post: "",
    preg_seis_post: "",
    preg_siete_post: "",
    preg_ocho_post: "",
    preg_nueve_post: "",
    preg_diez_post: "",
    lug_post: "",
    fec_post: "",
  });
  // Estado para la imagen
  const [imagenFile, setImagenFile] = useState(null);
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
    // 2. Formación Primaria y Secundaria
    reg_estud_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,20}$/,
      isValid: true,
    },
    instsup_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,40}$/,
      isValid: true,
    },
    fac_inst_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,40}$/,
      isValid: true,
    },
    dirinst_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,60}$/,
      isValid: true,
    },
    totsemanio_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,15}$/,
      isValid: true,
    },
    semanioing_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,15}$/,
      isValid: true,
    },
    depainst_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    provinst_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    locainst_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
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
    // 3. Datos de los padres
    nom_pad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    ci_pad_post: { regex: /^\d{6,12}$/, isValid: true },
    tel_pad_post: { regex: /^\d{8,12}$/, isValid: true },
    ciu_pad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    prov_pad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    loc_pad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    ocu_pad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,40}$/,
      isValid: true,
    },
    nom_mad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,40}$/,
      isValid: true,
    },
    ci_mad_post: { regex: /^\d{6,12}$/, isValid: true },
    tel_mad_post: { regex: /^\d{8,12}$/, isValid: true },
    ciu_mad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    prov_mad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    loc_mad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    ocu_mad_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,40}$/,
      isValid: true,
    },
    // 4. Datos de becas
    tipo_bec_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    lug_bec_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    // Preguntas
    preg_cinco_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    preg_seis_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    preg_siete_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    preg_ocho_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    preg_nueve_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    preg_diez_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,60}$/,
      isValid: true,
    },
    lug_post: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
  };
  const [isValid, setIsValid] = useState({
    //1. Información Personal
    nombre_post: true,
    apellido_post: true,
    ci_bec_post: true,
    // 2. Formación Primaria y Secundaria
    reg_estud_post: true,
    instsup_post: true,
    fac_inst_post: true,
    dirinst_post: true,
    totsemanio_post: true,
    semanioing_post: true,
    depainst_post: true,
    provinst_post: true,
    locainst_post: true,
    carr_post: true,
    semcurs_post: true,
    // 3. Datos de los padres
    nom_pad_post: true,
    ci_pad_post: true,
    tel_pad_post: true,
    ciu_pad_post: true,
    prov_pad_post: true,
    loc_pad_post: true,
    ocu_pad_post: true,
    nom_mad_post: true,
    ci_mad_post: true,
    tel_mad_post: true,
    ciu_mad_post: true,
    prov_mad_post: true,
    loc_mad_post: true,
    ocu_mad_post: true,
    // 4. Datos de becas
    bec_sino_post: true,
    tipo_bec_post: true,
    lug_bec_post: true,
    // Preguntas
    preg_cinco_post: true,
    preg_seis_post: true,
    preg_siete_post: true,
    preg_ocho_post: true,
    preg_nueve_post: true,
    preg_diez_post: true,
    lug_post: true,
    fec_post: true,
  });

  // Manejo de cambios en los campos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Validación especial para el campo de fecha
    if (name === "fec_post") {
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
            : "Fecha no válida",
        );
      } else {
        setErrorMessage(""); // Restablecer mensaje de error si es válido
      }
    } else {
      // Usar regex para otros campos según su validación específica
      const isValidValue = validation[name]?.regex.test(value) ?? false;
      setIsValid((prevState) => ({ ...prevState, [name]: isValidValue }));
    }
  };

  const steps = [
    {
      title: "Paso 1",
      content: (
        <>
          <Label>
            <b>1.- DATOS PERSONALES:</b>
          </Label>
          <FormGroup>
            <Label className="sr-only">Foto Perfil:</Label>
            <Input
              type="file"
              className="form-control"
              accept="imagen_post/*"
              onChange={(e) => setImagenFile(e.target.files[0])}
            />
          </FormGroup>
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
              placeholder="Apellido postulante"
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
        </>
      ),
    },
    {
      title: "Paso 2",
      content: (
        <>
          <Label>
            <b>2.- DATOS DEL CENTRO DE ESTUDIOS:</b>
          </Label>
          <FormGroup>
            <Label for="reg_estud_post" className="sr-only">
              Nº de Matricula:
            </Label>
            <Input
              type="text"
              name="reg_estud_post"
              placeholder="Ingresar código"
              id="reg_estud_post"
              value={formData.reg_estud_post}
              onChange={handleChange}
            />
            {!isValid.reg_estud_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="instsup_post" className="sr-only">
              Centro de Estudios:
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
            <Label for="fac_inst_post" className="sr-only">
              Facultad:
            </Label>
            <Input
              type="text"
              name="fac_inst_post"
              placeholder="Nombre facultad"
              id="fac_inst_post"
              value={formData.fac_inst_post}
              onChange={handleChange}
            />
            {!isValid.fac_inst_post && (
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
              placeholder="Nombre carrera"
              id="carr_post"
              value={formData.carr_post}
              onChange={handleChange}
            />
            {!isValid.carr_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="tipinst_post">Tipo de Centro:</Label>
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
            <Label for="tipcarr_post">Tipo de Carrera:</Label>
            <Input
              type="select"
              name="tipcarr_post"
              id="tipcarr_post"
              value={formData.tipcarr_post}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option> {/* Opción por defecto */}
              <option value="Licenciatura">Licenciatura</option>
              <option value="Técnico Superior">Técnico Superior</option>
              <option value="Técnico Medio">Técnico Medio</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="depainst_post" className="sr-only">
              Departamento:
            </Label>
            <Input
              type="text"
              name="depainst_post"
              placeholder="Departamento donde queda la institución"
              id="depainst_post"
              value={formData.depainst_post}
              onChange={handleChange}
            />
            {!isValid.depainst_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="provinst_post" className="sr-only">
              Provincia:
            </Label>
            <Input
              type="text"
              name="provinst_post"
              placeholder="Provincia donde queda la institución"
              id="provinst_post"
              value={formData.provinst_post}
              onChange={handleChange}
            />
            {!isValid.provinst_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="locainst_post" className="sr-only">
              Localidad:
            </Label>
            <Input
              type="text"
              name="locainst_post"
              placeholder="Localidad donde queda la institución"
              id="locainst_post"
              value={formData.locainst_post}
              onChange={handleChange}
            />
            {!isValid.locainst_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="dirinst_post" className="sr-only">
              Dirección (Zona/Calle/N°):
            </Label>
            <Input
              type="text"
              name="dirinst_post"
              placeholder="Provincia donde queda la institución"
              id="dirinst_post"
              value={formData.dirinst_post}
              onChange={handleChange}
            />
            {!isValid.dirinst_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="totsemanio_post" className="sr-only">
              Semestres/Años Carrera:
            </Label>
            <Input
              type="text"
              name="totsemanio_post"
              placeholder="Cuantos períodos dura la carrera"
              id="totsemanio_post"
              value={formData.totsemanio_post}
              onChange={handleChange}
            />
            {!isValid.totsemanio_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="semanioing_post" className="sr-only">
              Semestre/Año Ingreso:
            </Label>
            <Input
              type="text"
              name="semanioing_post"
              placeholder="En que período ingreso a su carrera"
              id="semanioing_post"
              value={formData.semanioing_post}
              onChange={handleChange}
            />
            {!isValid.semanioing_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="semcurs_post" className="sr-only">
              Último Semestre/Año Vencido:
            </Label>
            <Input
              type="text"
              name="semcurs_post"
              placeholder="Cual fue el último período que cursa"
              id="semcurs_post"
              value={formData.semcurs_post}
              onChange={handleChange}
            />
            {!isValid.semcurs_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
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
          <Label>
            <b>3.- DATOS DE LOS PADRES:</b>
          </Label>
          <FormGroup>
            <Label for="nom_pad_post" className="sr-only">
              Apellido(s) y Nombre(s) del padre:
            </Label>
            <Input
              type="text"
              name="nom_pad_post"
              placeholder="Nombre del padre"
              id="nom_pad_post"
              value={formData.nom_pad_post}
              onChange={handleChange}
            />
            {!isValid.nom_pad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ci_pad_post" className="sr-only">
              Nº Carnet de Identidad:
            </Label>
            <Input
              type="number"
              name="ci_pad_post"
              placeholder="Número CI del padre"
              id="ci_pad_post"
              value={formData.ci_pad_post}
              onChange={handleChange}
            />
            {!isValid.ci_pad_post && (
              <span style={{ color: "red" }}>Deben ser solo números</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="tel_pad_post" className="sr-only">
              Teléfono/Celular:
            </Label>
            <Input
              type="number"
              name="tel_pad_post"
              placeholder="Número de télefono o celular del padre"
              id="tel_pad_post"
              value={formData.tel_pad_post}
              onChange={handleChange}
            />
            {!isValid.tel_pad_post && (
              <span style={{ color: "red" }}>Deben ser solo números</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ciu_pad_post" className="sr-only">
              Ciudad de Procedencia:
            </Label>
            <Input
              type="text"
              name="ciu_pad_post"
              placeholder="Escribe el nombre de la ciudad"
              id="ciu_pad_post"
              value={formData.ciu_pad_post}
              onChange={handleChange}
            />
            {!isValid.ciu_pad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="prov_pad_post" className="sr-only">
              Provincia:
            </Label>
            <Input
              type="text"
              name="prov_pad_post"
              placeholder="Escribe el nombre de la provincia"
              id="prov_pad_post"
              value={formData.prov_pad_post}
              onChange={handleChange}
            />
            {!isValid.prov_pad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="loc_pad_post" className="sr-only">
              Localidad:
            </Label>
            <Input
              type="text"
              name="loc_pad_post"
              placeholder="Escribe el nombre de la localidad"
              id="loc_pad_post"
              value={formData.loc_pad_post}
              onChange={handleChange}
            />
            {!isValid.loc_pad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ocu_pad_post" className="sr-only">
              Ocupación Actual(Explique Brevemente):
            </Label>
            <Input
              type="text"
              name="ocu_pad_post"
              placeholder="Ocupación laboral"
              id="ocu_pad_post"
              value={formData.ocu_pad_post}
              onChange={handleChange}
            />
            {!isValid.ocu_pad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="nom_mad_post" className="sr-only">
              Apellido(s) y Nombre(s) del madre:
            </Label>
            <Input
              type="text"
              name="nom_mad_post"
              placeholder="Nombre del madre"
              id="nom_mad_post"
              value={formData.nom_mad_post}
              onChange={handleChange}
            />
            {!isValid.nom_mad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ci_mad_post" className="sr-only">
              Nº Carnet de Identidad:
            </Label>
            <Input
              type="number"
              name="ci_mad_post"
              placeholder="Número CI del madre"
              id="ci_mad_post"
              value={formData.ci_mad_post}
              onChange={handleChange}
            />
            {!isValid.ci_mad_post && (
              <span style={{ color: "red" }}>Deben ser solo números</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="tel_mad_post" className="sr-only">
              Teléfono/Celular:
            </Label>
            <Input
              type="number"
              name="tel_mad_post"
              placeholder="Número de télefono o celular del madre"
              id="tel_mad_post"
              value={formData.tel_mad_post}
              onChange={handleChange}
            />
            {!isValid.tel_mad_post && (
              <span style={{ color: "red" }}>Deben ser solo números</span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ciu_mad_post" className="sr-only">
              Ciudad de Procedencia:
            </Label>
            <Input
              type="text"
              name="ciu_mad_post"
              placeholder="Escribe el nombre de la ciudad"
              id="ciu_mad_post"
              value={formData.ciu_mad_post}
              onChange={handleChange}
            />
            {!isValid.ciu_mad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="prov_mad_post" className="sr-only">
              Provincia:
            </Label>
            <Input
              type="text"
              name="prov_mad_post"
              placeholder="Escribe el nombre de la provincia"
              id="prov_mad_post"
              value={formData.prov_mad_post}
              onChange={handleChange}
            />
            {!isValid.prov_mad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="loc_mad_post" className="sr-only">
              Localidad:
            </Label>
            <Input
              type="text"
              name="loc_mad_post"
              placeholder="Escribe el nombre de la localidad"
              id="loc_mad_post"
              value={formData.loc_mad_post}
              onChange={handleChange}
            />
            {!isValid.loc_mad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="ocu_mad_post" className="sr-only">
              Ocupación Actual(Explique Brevemente):
            </Label>
            <Input
              type="text"
              name="ocu_mad_post"
              placeholder="Ocupación laboral"
              id="ocu_mad_post"
              value={formData.ocu_mad_post}
              onChange={handleChange}
            />
            {!isValid.ocu_mad_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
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
          <Label>
            <b>4.- OBTUVO ALGUNA BECA ANTERIORMENTE?:</b>
          </Label>
          <FormGroup>
            <Label for="bec_sino_post">Tipo de Centro:</Label>
            <Input
              type="select"
              name="bec_sino_post"
              id="bec_sino_post"
              value={formData.bec_sino_post}
              onChange={handleChange}
            >
              <option value="">Seleccionar</option> {/* Opción por defecto */}
              <option value="Si">Si</option>
              <option value="No">No</option>
            </Input>
          </FormGroup>
          <FormGroup>
            <Label for="tipo_bec_post" className="sr-only">
              Tipo de Beca:
            </Label>
            <Input
              type="text"
              name="tipo_bec_post"
              placeholder="Describa el tipo de beca"
              id="tipo_bec_post"
              value={formData.tipo_bec_post}
              onChange={handleChange}
            />
            {!isValid.tipo_bec_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="lug_bec_post" className="sr-only">
              Lugar:
            </Label>
            <Input
              type="text"
              name="lug_bec_post"
              placeholder="En que lugar o institución obtuvo una beca"
              id="lug_bec_post"
              value={formData.lug_bec_post}
              onChange={handleChange}
            />
            {!isValid.lug_bec_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
          </FormGroup>
        </>
      ),
    },
    {
      title: "Paso 5",
      content: (
        <>
          <FormGroup>
            <Label for="preg_cinco_post" className="sr-only">
              ¿Por qué solicita usted la Beca a la Fundación Quakera para la
              Educación en Bolivia?(Detallar):
            </Label>
            <Input
              type="text"
              name="preg_cinco_post"
              placeholder="Escribe la respuesta"
              id="preg_cinco_post"
              value={formData.preg_cinco_post}
              onChange={handleChange}
            />
            {!isValid.preg_cinco_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="preg_seis_post" className="sr-only">
              ¿Quién cubre sus gastos de estudio, actualmente?:
            </Label>
            <Input
              type="text"
              name="preg_seis_post"
              placeholder="Escribe la respuesta"
              id="preg_seis_post"
              value={formData.preg_seis_post}
              onChange={handleChange}
            />
            {!isValid.preg_seis_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="preg_siete_post" className="sr-only">
              ¿Cuáles son tus gastos específicos que tú no puedes cubrir en tu
              estudio?:
            </Label>
            <Input
              type="text"
              name="preg_siete_post"
              placeholder="Escribe la respuesta"
              id="preg_siete_post"
              value={formData.preg_siete_post}
              onChange={handleChange}
            />
            {!isValid.preg_siete_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="preg_ocho_post" className="sr-only">
              ¿Cuál es tu presupuesto mensual de gastos en tu estudio? Detallar
              los gastos:
            </Label>
            <Input
              type="text"
              name="preg_ocho_post"
              placeholder="Escribe la respuesta"
              id="preg_ocho_post"
              value={formData.preg_ocho_post}
              onChange={handleChange}
            />
            {!isValid.preg_ocho_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="preg_nueve_post" className="sr-only">
              ¿Cuáles serían sus obligaciones en caso de ser aceptado como
              Becario/a de esta Institución?:
            </Label>
            <Input
              type="text"
              name="preg_nueve_post"
              placeholder="Escribe la respuesta"
              id="preg_nueve_post"
              value={formData.preg_nueve_post}
              onChange={handleChange}
            />
            {!isValid.preg_nueve_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="preg_diez_post" className="sr-only">
              La Fundación Quakera para la Educación en Bolivia (BQE-Bo),
              sostenido mediante sus valores, creemos que todos podemos apoyar
              al prójimo para ayudar a otros que también necesitan vivir bien.
              Si usted recibe ayuda de esta Institución. ¿Qué piensa hacer
              cuando ya sea profesional y estés trabajando para ayudar a otros
              necesitados, a cambio de la ayuda que podías recibir de BQE-Bo?:
            </Label>
            <Input
              type="text"
              name="preg_diez_post"
              placeholder="Escribe la respuesta"
              id="preg_diez_post"
              value={formData.preg_diez_post}
              onChange={handleChange}
            />
            {!isValid.preg_diez_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 50 letras y espacios
              </span>
            )}
          </FormGroup>
          <FormGroup>
            <Label for="lug_post" className="sr-only">
              Lugar y Fecha de Postulación:
            </Label>
            <Input
              type="text"
              name="lug_post"
              placeholder="ej: La Paz"
              id="lug_post"
              value={formData.lug_post}
              onChange={handleChange}
            />
            {!isValid.lug_post && (
              <span style={{ color: "red" }}>
                El texto debe tener como máximo 20 letras y espacios
              </span>
            )}
            <Input
              type="date"
              name="fec_post"
              placeholder="Postulación"
              id="fec_post"
              value={formData.fec_post}
              onChange={handleChange}
            />
            {!isValid.fec_post && (
              <span style={{ color: "red" }}>{errorMessage}</span>
            )}
          </FormGroup>
        </>
      ),
    },
  ];

  // Función para navegar al siguiente paso
  const nextStep = () => {
    setCurrentStep((prevStep) => Math.min(prevStep + 1, steps.length - 1));
  };

  // Función para volver al paso anterior
  const prevStep = () => {
    setCurrentStep((prevStep) => Math.max(prevStep - 1, 0));
  };

  //// Manejo del envío del formulario
  const baseUrlO = "https://bqef-bo.com/api/Post/regPost2.php";
  const cargarinfo = async (e) => {
    e.preventDefault();

    // Verificación de que los campos del paso 5 están completos
    const pasosCompletos =
      formData.nombre_post &&
      formData.apellido_post &&
      formData.ci_bec_post &&
      formData.reg_estud_post &&
      formData.instsup_post &&
      formData.fac_inst_post &&
      formData.dirinst_post &&
      formData.totsemanio_post &&
      formData.semanioing_post &&
      formData.depainst_post &&
      formData.provinst_post &&
      formData.locainst_post &&
      formData.carr_post &&
      formData.semcurs_post &&
      formData.nom_pad_post &&
      formData.ci_pad_post &&
      formData.tel_pad_post &&
      formData.ciu_pad_post &&
      formData.prov_pad_post &&
      formData.loc_pad_post &&
      formData.ocu_pad_post &&
      formData.nom_mad_post &&
      formData.ci_mad_post &&
      formData.tel_mad_post &&
      formData.ciu_mad_post &&
      formData.prov_mad_post &&
      formData.loc_mad_post &&
      formData.ocu_mad_post &&
      formData.tipo_bec_post &&
      formData.lug_bec_post &&
      formData.preg_cinco_post &&
      formData.preg_seis_post &&
      formData.preg_siete_post &&
      formData.preg_ocho_post &&
      formData.preg_nueve_post &&
      formData.preg_diez_post &&
      formData.lug_post;

    if (!pasosCompletos) {
      mostrarAlertaT();
      return;
    }

    // Si están completos, construyes el FormData y envías
    let fd = new FormData();
    // 1. Información Personal
    fd.append("imagen_post", imagenFile);
    fd.append("nombre_post", formData.nombre_post);
    fd.append("ci_bec_post", formData.ci_bec_post);
    fd.append("apellido_post", formData.apellido_post);
    // 2. Formación Academica
    fd.append("reg_estud_post", formData.reg_estud_post);
    fd.append("instsup_post", formData.instsup_post);
    fd.append("fac_inst_post", formData.fac_inst_post);
    fd.append("dirinst_post", formData.dirinst_post);
    fd.append("totsemanio_post", formData.totsemanio_post);
    fd.append("semanioing_post", formData.semanioing_post);
    fd.append("tipinst_post", formData.tipinst_post);
    fd.append("tipcarr_post", formData.tipcarr_post);
    fd.append("depainst_post", formData.depainst_post);
    fd.append("provinst_post", formData.provinst_post);
    fd.append("locainst_post", formData.locainst_post);
    fd.append("carr_post", formData.carr_post);
    fd.append("semcurs_post", formData.semcurs_post);
    // 3. Datos de los padres
    fd.append("nom_pad_post", formData.nom_pad_post);
    fd.append("ci_pad_post", formData.ci_pad_post);
    fd.append("tel_pad_post", formData.tel_pad_post);
    fd.append("ciu_pad_post", formData.ciu_pad_post);
    fd.append("prov_pad_post", formData.prov_pad_post);
    fd.append("loc_pad_post", formData.loc_pad_post);
    fd.append("ocu_pad_post", formData.ocu_pad_post);
    fd.append("nom_mad_post", formData.nom_mad_post);
    fd.append("ci_mad_post", formData.ci_mad_post);
    fd.append("tel_mad_post", formData.tel_mad_post);
    fd.append("ciu_mad_post", formData.ciu_mad_post);
    fd.append("prov_mad_post", formData.prov_mad_post);
    fd.append("loc_mad_post", formData.loc_mad_post);
    fd.append("ocu_mad_post", formData.ocu_mad_post);
    // 4. Datos de becas
    fd.append("bec_sino_post", formData.bec_sino_post);
    fd.append("tipo_bec_post", formData.tipo_bec_post);
    fd.append("lug_bec_post", formData.lug_bec_post);
    // Preguntas
    fd.append("preg_cinco_post", formData.preg_cinco_post);
    fd.append("preg_seis_post", formData.preg_seis_post);
    fd.append("preg_siete_post", formData.preg_siete_post);
    fd.append("preg_ocho_post", formData.preg_ocho_post);
    fd.append("preg_nueve_post", formData.preg_nueve_post);
    fd.append("preg_diez_post", formData.preg_diez_post);
    fd.append("lug_post", formData.lug_post);
    fd.append("fec_post", formData.fec_post);

    try {
      const res = await axios.post(baseUrlO, fd);
      console.log(res.data);
      mostrarAlertaE(); // o la función que uses para notificar
    } catch (error) {
      // console.error("Error al guardar:", error);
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
        <Col xs="12" sm="10" md="8" lg="12">
          <Form onSubmit={(e) => cargarinfo(e)} className="f1">
            {/* Título del formulario */}
            <div className="tra title-form" style={{ borderRadius: "5px" }}>
              <h2>{steps[currentStep].title}</h2>
            </div>

            {/* Barra de progreso */}
            <div className="f1-steps">
              <div className="f1-progress">
                <div
                  className="f1-progress-line"
                  style={{
                    width: `${((currentStep + 1) / steps.length) * 100}%`,
                  }}
                ></div>
              </div>
              {/* Contenedor de los pasos */}
              <div className="f1-steps-container d-flex flex-wrap justify-content-center align-items-center">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`f1-step ${
                      currentStep === index ? "active" : ""
                    } d-flex flex-column align-items-center mx-2 my-2`}
                    style={{ minWidth: "60px" }}
                  >
                    {/* Icono */}
                    <div className="f1-step-icon mb-1">
                      {index === 0 && <FaUser />}
                      {index === 1 && <FaUser />}
                      {index === 2 && <FaUser />}
                      {index === 3 && <FaUser />}
                      {index === 4 && <FaCheck />}
                    </div>
                    {/* Título */}
                    <p className="text-center" style={{ fontSize: "0.8rem" }}>
                      {step.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contenido del paso actual */}
            <div>
              {steps[currentStep].content}
              <div className="f1-buttons d-flex flex-wrap justify-content-center mt-3">
                {currentStep > 0 && (
                  <Button
                    type="button"
                    color="danger"
                    onClick={prevStep}
                    className="mr-2 mb-2"
                  >
                    Atrás
                  </Button>
                )}
                &nbsp;&nbsp;
                {currentStep < steps.length - 1 ? (
                  <Button
                    type="button"
                    color="primary"
                    onClick={nextStep}
                    disabled={
                      !(
                        isValid.nombre_post &&
                        isValid.apellido_post &&
                        isValid.ci_bec_post &&
                        isValid.reg_estud_post &&
                        isValid.instsup_post &&
                        isValid.fac_inst_post &&
                        isValid.dirinst_post &&
                        isValid.totsemanio_post &&
                        isValid.semanioing_post &&
                        isValid.depainst_post &&
                        isValid.provinst_post &&
                        isValid.locainst_post &&
                        isValid.carr_post &&
                        isValid.semcurs_post &&
                        isValid.nom_pad_post &&
                        isValid.ci_pad_post &&
                        isValid.tel_pad_post &&
                        isValid.ciu_pad_post &&
                        isValid.prov_pad_post &&
                        isValid.loc_pad_post &&
                        isValid.ocu_pad_post &&
                        isValid.nom_mad_post &&
                        isValid.ci_mad_post &&
                        isValid.tel_mad_post &&
                        isValid.ciu_mad_post &&
                        isValid.prov_mad_post &&
                        isValid.loc_mad_post &&
                        isValid.ocu_mad_post &&
                        isValid.tipo_bec_post &&
                        isValid.lug_bec_post &&
                        isValid.preg_cinco_post &&
                        isValid.preg_seis_post &&
                        isValid.preg_siete_post &&
                        isValid.preg_ocho_post &&
                        isValid.preg_nueve_post &&
                        isValid.preg_diez_post &&
                        isValid.lug_post
                      )
                    }
                    className="mr-2 mb-2"
                  >
                    Siguiente
                  </Button>
                ) : (
                  <Button type="submit" color="success" className="mb-2">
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
