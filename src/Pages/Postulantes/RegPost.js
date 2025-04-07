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
    // 1. Información Personal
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

    // 2. Formación Primaria y Secundaria
    inst_post: "",
    tipcol_post: "",
    gradcol_post: "",
    prom_post: "",
    trab_post: "",

    // 3. Proceso de Formación en Educación Superior
    instsup_pad: "",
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
    promA3_post: "",
    promA4_post: "",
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
  // Objeto de validación para diversos campos de entrada de datos
  const validation = {
    // 1. Información Personal
    nombre_post: {
      // Validación para el nombre: permite solo letras y espacios, hasta un máximo de 20 caracteres
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true, // Este valor se actualizará basado en la validación
    },
    apellido_post: {
      // Validación similar para el apellido
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    ci_bec_post: {
      // Validación para la cédula de identidad: solo números (1 a 12 dígitos)
      regex: /^\d{1,12}$/,
      isValid: true,
    },
    nacion_post: {
      // Validación para la nacionalidad: solo letras y espacios, hasta 30 caracteres
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    exp_bec_post: {
      // Validación para la experiencia: solo letras y espacios, hasta 30 caracteres
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    fec_bec_post: {
      // Validación para la fecha de beca: se valida el formato y su validez como fecha
      isValid: false, // Valor inicial que se actualiza con la función de validación
      validate: (value) => {
        // Expresión regular para verificar si el formato de fecha es YYYY-MM-DD
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!value.match(dateRegex)) {
          return false; // Si el formato no coincide, es inválido
        }

        // Conversión a objeto Date para verificar la validez de la fecha
        const date = new Date(value);
        if (isNaN(date.getTime())) {
          return false; // Si la fecha no es válida, retorna falso
        }

        // Aquí podrías añadir lógica adicional para validar rangos específicos, si es necesario.

        return true; // La fecha es válida si pasa ambas verificaciones
      },
    },
    edad_post: {
      // Validación para la edad: solo permite números (1 a 3 dígitos)
      regex: /^\d{1,3}$/,
      isValid: true,
    },
    servmil_post: {
      // Validación para el servicio militar: solo permite números (1 a 4 dígitos)
      regex: /^\d{1,4}$/,
      isValid: true,
    },
    celular_post: {
      // Validación para el número de celular: de 8 a 12 dígitos
      regex: /^\d{8,12}$/,
      isValid: true,
    },
    email_post: {
      // Validación para el correo electrónico: debe seguir el formato estándar
      regex:
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      isValid: false, // Inicialmente se considera inválido
    },
    dir_post: {
      // Validación para la dirección: permite letras, números y caracteres de puntuación, hasta 50 caracteres
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s.,]{1,50}$/,
      isValid: true,
    },

    // 2. Formación Académica
    inst_post: {
      // Validación para el nombre de la institución: permite letras, números y espacios, hasta 30 caracteres
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,30}$/,
      isValid: true,
    },
    tipcol_post: {
      // Validación para el tipo de colegio: permite letras, números y espacios, hasta 30 caracteres
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,30}$/,
      isValid: true,
    },
    gradcol_post: {
      // Validación para el grado de colegio: permite letras y espacios, hasta 30 caracteres
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    prom_post: {
      // Validación para el promedio: permite letras y espacios, hasta 30 caracteres
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    trab_post: {
      // Validación para la ocupación: permite letras y espacios, hasta 30 caracteres
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },

    // 3. Proceso de Formación en Educación Superior
    instsup_pad: {
      // Institución del padre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,30}$/,
      isValid: true,
    },
    dirinst_post: {
      // Dirección de la institución
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s.,]{1,50}$/, // Permitir caracteres como puntos y comas
      isValid: true,
    },
    tipinst_post: {
      // Tipo de institución
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,8}$/,
      isValid: true,
    },
    paginst_post: {
      // Pagina de la institución
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,50}$/,
      isValid: true,
    },
    anioing_post: {
      // Año de ingreso
      regex: /^\d{4}$/, // Solo año (4 dígitos)
      isValid: true,
    },
    matri_post: {
      // Matrícula
      regex: /^\d{4}$/, // Solo 4 dígitos
      isValid: true,
    },
    carr_post: {
      // Carrera
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,50}$/,
      isValid: true,
    },
    semcurs_post: {
      // Semestre cursado
      regex: /^\d{1,2}$/, // 1 o 2 dígitos (01-12)
      isValid: true,
    },
    prom1_post: {
      // Promedio 1
      regex: /^(\d|[1-9][0-9]|100)$/, // 0-100
      isValid: true,
    },
    prom2_post: {
      // Promedio 2
      regex: /^(\d|[1-9][0-9]|100)$/, // 0-100
      isValid: true,
    },
    prom3_post: {
      // Promedio 3
      regex: /^(\d|[1-9][0-9]|100)$/, // 0-100
      isValid: true,
    },
    prom4_post: {
      // Promedio 4
      regex: /^(\d|[1-9][0-9]|100)$/, // 0-100
      isValid: true,
    },
    promA1_post: {
      // Promedio A1
      regex: /^(\d|[1-9][0-9]|100)$/, // 0-100
      isValid: true,
    },
    promA2_post: {
      // Promedio A2
      regex: /^(\d|[1-9][0-9]|100)$/, // 0-100
      isValid: true,
    },
    promA3_post: {
      // Promedio A3
      regex: /^(\d|[1-9][0-9]|100)$/, // 0-100
      isValid: true,
    },
    promA4_post: {
      // Promedio A4
      regex: /^(\d|[1-9][0-9]|100)$/, // 0-100
      isValid: true,
    },
    xqcarr_post: {
      // Que carrera
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    gast_post: {
      // Gastos
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,30}$/,
      isValid: true,
    },
    semanio_post: {
      // Semana de estudio
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    turnstu_post: {
      // Turno de estudio
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    diststu_post: {
      // Distancia del estudio
      regex: /^\d+$/, // Solo números
      isValid: true,
    },
    xqmedio_post: {
      // Qué medio usa
      regex: /^\d+$/, // Solo números
      isValid: true,
    },
    cuartpag_post: {
      // Cuarta página
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    otract_post: {
      // Otra trayectoria
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },

    // 4. Datos de la Familia
    nomp_post: {
      // Nombre del padre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    edadp_post: {
      // Edad del padre
      regex: /^(1[01][0-9]|120|[1-9]?[0-9])$/,
      isValid: true,
    },
    celp_post: {
      // Celular del padre
      regex: /^\d{8,12}$/,
      isValid: true,
    },
    profp_post: {
      // Profesión del padre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    trabp_post: {
      // Trabajo del padre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    actp_post: {
      // Actividad del padre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    htrabp_post: {
      // Horas de trabajo del padre
      regex: /^\d{1,2}$/, // 0-99 horas
      isValid: true,
    },
    ingp_post: {
      // Ingreso del padre
      regex: /^\d+$/, // Solo números
      isValid: true,
    },
    nomm_post: {
      // Nombre de la madre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    edadm_post: {
      // Edad de la madre
      regex: /^(1[01][0-9]|120|[1-9]?[0-9])$/,
      isValid: true,
    },
    celm_post: {
      // Celular de la madre
      regex: /^\d{8,12}$/,
      isValid: true,
    },
    profm_post: {
      // Profesión de la madre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    trabm_post: {
      // Trabajo de la madre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    actm_post: {
      // Actividad de la madre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    htrabm_post: {
      // Horas de trabajo de la madre
      regex: /^\d{1,2}$/, // 0-99 horas
      isValid: true,
    },
    ingm_post: {
      // Ingreso de la madre
      regex: /^\d+$/, // Solo números
      isValid: true,
    },
    dirpm_post: {
      // Dirección del padre
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s.,]{1,50}$/, // Permitir caracteres como puntos y comas
      isValid: true,
    },
    vivepm_post: {
      // Vive con el padre (Sí/No)
      regex: /^(Sí|No)$/, // Solo aceptar "Sí" o "No"
      isValid: true,
    },
    casapm_post: {
      // Casa propia del padre (Sí/No)
      regex: /^(Sí|No)$/, // Solo aceptar "Sí" o "No"
      isValid: true,
    },
    alqpm_post: {
      // Alquiler del padre (Sí/No)
      regex: /^(Sí|No)$/, // Solo aceptar "Sí" o "No"
      isValid: true,
    },
    pagalq_post: {
      // Pago alquiler del padre
      regex: /^\d+$/, // Solo números
      isValid: true,
    },
    ayubec_post: {
      // Ayuda beca del padre (Sí/No)
      regex: /^(Sí|No)$/, // Solo aceptar "Sí" o "No"
      isValid: true,
    },
    quienbec_post: {
      // Quien recibe la beca
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,50}$/,
      isValid: true,
    },
    herm_post: {
      // Número de hermanos
      regex: /^\d+$/, // Solo números
      isValid: true,
    },
    hermm_post: {
      // Número de hermanas
      regex: /^\d+$/, // Solo números
      isValid: true,
    },
    hermv_post: {
      // Número de hermanos vivos
      regex: /^\d+$/, // Solo números
      isValid: true,
    },

    // 5. Datos de la congregación
    igle_post: {
      // Iglesia nacional
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
      value: "",
    },
    junmen_post: {
      // Junta mensual
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
      value: "",
    },
    congdep_post: {
      // Congregación dependiente
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
      value: "",
    },
    nompast_post: {
      // Apellidos y nombre(s) del Pastor
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,150}$/,
      isValid: true,
      value: "",
    },
    celpast_post: {
      // N° Celular del Pastor
      regex: /^\d{8,12}$/,
      isValid: true,
      value: "",
    },
    pregI1_post: {
      // Con quiénes de su familia se congrega
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
      value: "",
    },
    pregI2_post: {
      // Desde cuándo se congrega y por qué
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,150}$/,
      isValid: true,
      value: "",
    },
    pregI3_post: {
      // Describa su participación actual en la Iglesia
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,150}$/,
      isValid: true,
      value: "",
    },
  };

  // Utilizar el estado de React para gestionar la validez de los campos del formulario
  const [isValid, setIsValid] = useState({
    // 1. Información Personal
    nombre_post: true, // Indica si el campo 'nombre' es válido
    apellido_post: true, // Indica si el campo 'apellido' es válido
    exp_bec_post: true, // Indica si el campo 'experiencia de beca' es válido
    fec_bec_post: true, // Indica si la 'fecha de la beca' es válida
    edad_post: true, // Indica si la 'edad' es válida
    servmil_post: true, // Indica si el 'servicio militar' es válido
    celular_post: true, // Indica si el 'número de celular' es válido
    email_post: true, // Indica si el 'correo electrónico' es válido
    ci_bec_post: true, // Indica si la 'cédula de identidad' es válida
    nacion_post: true, // Indica si la 'nacionalidad' es válida
    dir_post: true, // Indica si la 'dirección' es válida

    // 2. Formación Primaria y Secundaria
    inst_post: true, // Indica si la 'institución' es válida
    tipcol_post: true, // Indica si el 'tipo de colegio' es válido
    gradcol_post: true, // Indica si el 'grado de colegio' es válido
    prom_post: true, // Indica si el 'promedio' es válido
    trab_post: true, // Indica si la 'ocupación' es válida

    // 3. Proceso de Formación en Educación Superior
    instsup_pad: true, // Indica si la 'institución del padre' es válida
    dirinst_post: true, // Indica si la 'dirección de la institución' es válida
    tipinst_post: true, // Indica si el 'tipo de institución' es válido
    paginst_post: true, // Indica si la 'página de la institución' es válida
    anioing_post: true, // Indica si el 'año de ingreso' es válido
    matri_post: true, // Indica si la 'matrícula' es válida
    carr_post: true, // Indica si la 'carrera' es válida
    semcurs_post: true, // Indica si el 'semestre cursado' es válido
    prom1_post: true, // Indica si el primer 'promedio' es válido
    prom2_post: true, // Indica si el segundo 'promedio' es válido
    prom3_post: true, // Indica si el tercer 'promedio' es válido
    prom4_post: true, // Indica si el cuarto 'promedio' es válido
    promA1_post: true, // Indica si el primer 'promedio académico' es válido
    promA2_post: true, // Indica si el segundo 'promedio académico' es válido
    promA3_post: true, // Indica si el tercer 'promedio académico' es válido
    promA4_post: true, // Indica si el cuarto 'promedio académico' es válido
    xqcarr_post: true, // Indica si el '¿qué carrera?' es válido
    gast_post: true, // Indica si los 'gastos' son válidos
    semanio_post: true, // Indica si la 'semana de estudio' es válida
    turnstu_post: true, // Indica si el 'turno de estudio' es válido
    diststu_post: true, // Indica si la 'distancia del estudio' es válida
    xqmedio_post: true, // Indica si el '¿qué medio usa?' es válido
    cuartpag_post: true, // Indica si la 'cuarta página' es válida
    otract_post: true, // Indica si la 'otra trayectoria' es válida

    // 4. Datos de la Familia
    nomp_post: true, // Nombre del padre
    edadp_post: true, // Edad del padre
    celp_post: true, // Celular del padre
    profp_post: true, // Profesión del padre
    trabp_post: true, // Trabajo del padre
    actp_post: true, // Actividad del padre
    htrabp_post: true, // Horas de trabajo del padre
    ingp_post: true, // Ingreso del padre

    nomm_post: true, // Nombre de la madre
    edadm_post: true, // Edad de la madre
    celm_post: true, // Celular de la madre
    profm_post: true, // Profesión de la madre
    trabm_post: true, // Trabajo de la madre
    actm_post: true, // Actividad de la madre
    htrabm_post: true, // Horas de trabajo de la madre
    ingm_post: true, // Ingreso de la madre

    dirpm_post: true, // Dirección del padre
    vivepm_post: true, // Vive con el padre (Sí/No)
    casapm_post: true, // Casa propia del padre (Sí/No)
    alqpm_post: true, // Alquiler del padre (Sí/No)
    pagalq_post: true, // Pago alquiler del padre
    ayubec_post: true, // Ayuda beca del padre (Sí/No)
    quienbec_post: true, // Quien recibe la beca
    herm_post: true, // Número de hermanos
    hermm_post: true, // Número de hermanas
    hermv_post: true, // Número de hermanos vivos

    // 5. Datos de la congregación
    igle_post: true, // Iglesia nacional
    junmen_post: true, // Junta mensual
    congdep_post: true, // Congregación dependiente
    nompast_post: true, // Apellidos y nombre(s) del Pastor
    celpast_post: true, // N° Celular del Pastor
    pregI1_post: true, // Con quiénes de su familia se congrega
    pregI2_post: true, // Desde cuándo se congrega y por qué
    pregI3_post: true, // Describa su participación actual en la Iglesia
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
  const peticionPut = async () => {
    var f = new FormData();

    // 1. Información Personal
    f.append("nombre_post", data.nombre_post); // Nombre del estudiante
    f.append("apellido_post", data.apellido_post); // Apellido del estudiante
    f.append("fec_bec_post", data.fec_bec_post); // Fecha de la beca
    f.append("exp_bec_post", data.exp_bec_post); // Experiencia de beca
    f.append("edad_post", data.edad_post); // Edad del estudiante
    f.append("ci_bec_post", data.ci_bec_post); // Cédula de identidad
    f.append("nacion_post", data.nacion_post); // Nacionalidad
    f.append("servmil_post", data.servmil_post); // Servicio militar
    f.append("celular_post", data.celular_post); // Número de celular
    f.append("email_post", data.email_post); // Correo electrónico
    f.append("dir_post", data.dir_post); // Dirección

    // 2. Formación Primaria y Secundaria
    f.append("inst_post", data.inst_post); // Institución
    f.append("tipcol_post", data.tipcol_post); // Tipo de colegio
    f.append("gradcol_post", data.gradcol_post); // Grado de colegio
    f.append("prom_post", data.prom_post); // Promedio
    f.append("trab_post", data.trab_post); // Ocupación

    // 3. Proceso de Formación en Educación Superior
    f.append("instsup_pad", data.instsup_pad); // Institución del padre
    f.append("dirinst_post", data.dirinst_post); // Dirección de la institución
    f.append("tipinst_post", data.tipinst_post); // Tipo de institución
    f.append("paginst_post", data.paginst_post); // Página de la institución
    f.append("anioing_post", data.anioing_post); // Año de ingreso
    f.append("matri_post", data.matri_post); // Matrícula
    f.append("carr_post", data.carr_post); // Carrera
    f.append("semcurs_post", data.semcurs_post); // Semestre cursado
    f.append("prom1_post", data.prom1_post); // Primer promedio
    f.append("prom2_post", data.prom2_post); // Segundo promedio
    f.append("prom3_post", data.prom3_post); // Tercer promedio
    f.append("prom4_post", data.prom4_post); // Cuarto promedio
    f.append("promA1_post", data.promA1_post); // Primer promedio académico
    f.append("promA2_post", data.promA2_post); // Segundo promedio académico
    f.append("promA3_post", data.promA3_post); // Tercer promedio académico
    f.append("promA4_post", data.promA4_post); // Cuarto promedio académico
    f.append("xqcarr_post", data.xqcarr_post); // ¿Qué carrera?
    f.append("gast_post", data.gast_post); // Gastos
    f.append("semanio_post", data.semanio_post); // Semana de estudio
    f.append("turnstu_post", data.turnstu_post); // Turno de estudio
    f.append("diststu_post", data.diststu_post); // Distancia del estudio
    f.append("xqmedio_post", data.xqmedio_post); // ¿Qué medio utiliza?
    f.append("cuartpag_post", data.cuartpag_post); // Cuarta página
    f.append("otract_post", data.otract_post); // Otra trayectoria

    // 4. Datos de la Familia
    f.append("nomp_post", data.nomp_post); // Nombre del padre
    f.append("edadp_post", data.edadp_post); // Edad del padre
    f.append("celp_post", data.celp_post); // Celular del padre
    f.append("profp_post", data.profp_post); // Profesión del padre
    f.append("trabp_post", data.trabp_post); // Trabajo del padre
    f.append("actp_post", data.actp_post); // Actividad del padre
    f.append("htrabp_post", data.htrabp_post); // Horas de trabajo del padre
    f.append("ingp_post", data.ingp_post); // Ingreso del padre

    f.append("nomm_post", data.nomm_post); // Nombre de la madre
    f.append("edadm_post", data.edadm_post); // Edad de la madre
    f.append("celm_post", data.celm_post); // Celular de la madre
    f.append("profm_post", data.profm_post); // Profesión de la madre
    f.append("trabm_post", data.trabm_post); // Trabajo de la madre
    f.append("actm_post", data.actm_post); // Actividad de la madre
    f.append("htrabm_post", data.htrabm_post); // Horas de trabajo de la madre
    f.append("ingm_post", data.ingm_post); // Ingreso de la madre

    f.append("dirpm_post", data.dirpm_post); // Dirección del padre
    f.append("vivepm_post", data.vivepm_post); // Vive con el padre (Sí/No)
    f.append("casapm_post", data.casapm_post); // Casa propia del padre (Sí/No)
    f.append("alqpm_post", data.alqpm_post); // Alquiler del padre (Sí/No)
    f.append("pagalq_post", data.pagalq_post); // Pago alquiler del padre
    f.append("ayubec_post", data.ayubec_post); // Ayuda beca del padre (Sí/No)
    f.append("quienbec_post", data.quienbec_post); // Quien recibe la beca
    f.append("herm_post", data.herm_post); // Número de hermanos
    f.append("hermm_post", data.hermm_post); // Número de hermanas
    f.append("hermv_post", data.hermv_post); // Número de hermanos vivos

    // 5. Datos de la congregación
    f.append("igle_post", data.igle_post); // Iglesia nacional
    f.append("junmen_post", data.junmen_post); // Junta mensual
    f.append("congdep_post", data.congdep_post); // Congregación dependiente
    f.append("nompast_post", data.nompast_post); // Apellidos y nombre(s) del Pastor
    f.append("celpast_post", data.celpast_post); // N° Celular del Pastor
    f.append("pregI1_post", data.pregI1_post); // Con quiénes de su familia se congrega
    f.append("pregI2_post", data.pregI2_post); // Desde cuándo se congrega y por qué
    f.append("pregI3_post", data.pregI3_post); // Describa su participación actual en la Iglesia
    f.append("METHOD", "PUT");
    await axios
      .post(`https://bqef-bo.com/api/Post/regPost.php`, f)
      .then((response) => {
        setData(response.data);
        console.log(response.data);
        mostrarAlertaU();
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {}, []);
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
  // Función que determina si el formulario es válido
  const toggle = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };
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
            <NavItem>
              <NavLink
                className={classnames({ active: activeTab === "4" })}
                onClick={() => toggle("4")}>
                <b>Datos de la familia</b>
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                className={classnames({ active: activeTab === "5" })}
                onClick={() => toggle("5")}>
                <b>Datos de su congregación</b>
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
                      <Label for="tipcol_post">Tipo institución:</Label>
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
            <TabPane tabId="4">
              <Form onSubmit={peticionPut} className="frm">
                <Row>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Apellidos y nombre(s) del padre:</Label>
                      <Input
                        name="nomp_post"
                        type="text"
                        onChange={handleChange}
                        value={data.nomp_post}
                      />
                      {!isValid.nomp_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Edad:</Label>
                      <Input
                        name="edadp_post"
                        type="text"
                        onChange={handleChange}
                        value={data.edadp_post}
                      />
                      {!isValid.edadp_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label>N° celular:</Label>
                      <Input
                        name="celp_post"
                        type="text"
                        onChange={handleChange}
                        value={data.celp_post}
                      />
                      {!isValid.celp_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Profesión:</Label>
                      <Input
                        name="profp_post"
                        type="text"
                        onChange={handleChange}
                        value={data.profp_post}
                      />
                      {!isValid.profp_post && (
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
                        name="trabp_post"
                        type="text"
                        onChange={handleChange}
                        value={data.trabp_post}
                      />
                      {!isValid.trabp_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Actividad/es que realiza:</Label>
                      <Input
                        name="actp_post"
                        type="text"
                        onChange={handleChange}
                        value={data.actp_post}
                      />
                      {!isValid.actp_post && (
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
                      <Label>¿Cuántas horas al día trabaja? :</Label>
                      <Input
                        name="htrabp_post"
                        type="text"
                        onChange={handleChange}
                        value={data.htrabp_post}
                      />
                      {!isValid.htrabp_post && (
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
                        name="ingp_post"
                        type="text"
                        onChange={handleChange}
                        value={data.ingp_post}
                      />
                      {!isValid.ingp_post && (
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
                      <Label>Apellidos y nombre(s) de la madre:</Label>
                      <Input
                        name="nomm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.nomm_post}
                      />
                      {!isValid.nomm_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Edad:</Label>
                      <Input
                        name="edadm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.edadm_post}
                      />
                      {!isValid.edadm_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={3}>
                    <FormGroup>
                      <Label>N° celular:</Label>
                      <Input
                        name="celm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.celm_post}
                      />
                      {!isValid.celm_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={3}>
                    <FormGroup>
                      <Label>Profesión:</Label>
                      <Input
                        name="profm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.profm_post}
                      />
                      {!isValid.profm_post && (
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
                        name="trabm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.trabm_post}
                      />
                      {!isValid.trabm_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Actividad/es que realiza:</Label>
                      <Input
                        name="actm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.actm_post}
                      />
                      {!isValid.actm_post && (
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
                      <Label>¿Cuántas horas al día trabaja?:</Label>
                      <Input
                        name="htrabm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.htrabm_post}
                      />
                      {!isValid.htrabm_post && (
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
                        name="ingm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.ingm_post}
                      />
                      {!isValid.ingm_post && (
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
                        name="dirpm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.dirpm_post}
                      />
                      {!isValid.dirpm_post && (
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
                        name="vivepm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.vivepm_post}
                      />
                      {!isValid.vivepm_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Label>
                    Y si vive solo/a, lejos de su familia describa, ¿en qué
                    condiciones vive usted y por qué?
                  </Label>
                  <Col md={6}>
                    <FormGroup>
                      <Label for="casapm_post">
                        ¿Su familia tiene casa propia?:
                      </Label>
                      <Input
                        type="select"
                        name="casapm_post"
                        id="casapm_post"
                        onChange={handleChange}
                        value={data.casapm_post}>
                        <option value="">Seleccione una opción</option>
                        <option value="Sí">Sí</option>
                        <option value="No">No</option>
                      </Input>
                      {!isValid.casapm_post && (
                        <span style={{ color: "red" }}>
                          Debes seleccionar una opción
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={6}>
                    <Label>Si la respuesta es NO:</Label>
                    <FormGroup>
                      <Label for="alqpm_post">
                        ¿Su familia y usted viven en un cuarto o casa en
                        alquiler?
                      </Label>
                      <Input
                        type="select"
                        name="alqpm_post"
                        id="alqpm_post"
                        onChange={handleChange}
                        value={data.alqpm_post}>
                        <option value="">Seleccione una opción</option>
                        <option value="Sí">Sí</option>
                        <option value="No">No</option>
                      </Input>
                      {!isValid.alqpm_post && (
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
                        ¿Cuánto paga mensualmente por el cuarto o casa?:
                      </Label>
                      <Input
                        name="pagalq_post"
                        type="text"
                        onChange={handleChange}
                        value={data.pagalq_post}
                      />
                      {!isValid.pagalq_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={6}>
                    <FormGroup>
                      <Label>
                        ¿Alguien de su familia recibió la ayuda de la Fundación
                        Quakera para la Educación en Bolivia?:
                      </Label>
                      <Input
                        name="ayubec_post"
                        type="text"
                        onChange={handleChange}
                        value={data.ayubec_post}
                      />
                      {!isValid.ayubec_post && (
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
                      <Label>¿Quién fue o quiénes fueron?:</Label>
                      <Input
                        name="quienbec_post"
                        type="text"
                        onChange={handleChange}
                        value={data.quienbec_post}
                      />
                      {!isValid.quienbec_post && (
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
                      <Label>N° Total de hermanos(as):</Label>
                      <Input
                        name="herm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.herm_post}
                      />
                      {!isValid.herm_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={4}>
                    <FormGroup>
                      <Label>N° Mujeres:</Label>
                      <Input
                        name="hermm_post"
                        type="text"
                        onChange={handleChange}
                        value={data.hermm_post}
                      />
                      {!isValid.hermm_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={4}>
                    <FormGroup>
                      <Label>N° Varones</Label>
                      <Input
                        name="hermv_post"
                        type="text"
                        onChange={handleChange}
                        value={data.hermv_post}
                      />
                      {!isValid.hermv_post && (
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
                            <th>N°</th>
                            <th>Apellidos y Nombre(s) de los hermanos:</th>
                            <th>Actividad que realiza (especificar):</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>1.</td>
                            <td>
                              <Input
                                name="her1_post"
                                type="text"
                                onChange={handleChange}
                                value={data.her1_post}
                              />
                              {!isValid.her1_post && (
                                <span style={{ color: "red" }}>
                                  El texto debe tener como máximo 30 letras y
                                  espacios
                                </span>
                              )}
                            </td>
                            <td>
                              <Input
                                name="acth1_post"
                                type="text"
                                onChange={handleChange}
                                value={data.acth1_post}
                              />
                              {!isValid.acth1_post && (
                                <span style={{ color: "red" }}>
                                  El texto debe tener como máximo 30 letras y
                                  espacios
                                </span>
                              )}
                            </td>
                          </tr>
                          <tr>
                            <td>2.</td>
                            <td>
                              <Input
                                name="her2_post"
                                type="text"
                                onChange={handleChange}
                                value={data.her2_post}
                              />
                              {!isValid.her2_post && (
                                <span style={{ color: "red" }}>
                                  El texto debe tener como máximo 30 letras y
                                  espacios
                                </span>
                              )}
                            </td>
                            <td>
                              <Input
                                name="acth2_post"
                                type="text"
                                onChange={handleChange}
                                value={data.acth2_post}
                              />
                              {!isValid.acth2_post && (
                                <span style={{ color: "red" }}>
                                  El texto debe tener como máximo 30 letras y
                                  espacios
                                </span>
                              )}
                            </td>
                          </tr>
                          <tr>
                            <td>3.</td>
                            <td>
                              <Input
                                name="her3_post"
                                type="text"
                                onChange={handleChange}
                                value={data.her3_post}
                              />
                              {!isValid.her3_post && (
                                <span style={{ color: "red" }}>
                                  El texto debe tener como máximo 30 letras y
                                  espacios
                                </span>
                              )}
                            </td>
                            <td>
                              <Input
                                name="acth3_post"
                                type="text"
                                onChange={handleChange}
                                value={data.acth3_post}
                              />
                              {!isValid.acth3_post && (
                                <span style={{ color: "red" }}>
                                  El texto debe tener como máximo 30 letras y
                                  espacios
                                </span>
                              )}
                            </td>
                          </tr>
                          <tr>
                            <td>4.</td>
                            <td>
                              <Input
                                name="her4_post"
                                type="text"
                                onChange={handleChange}
                                value={data.her4_post}
                              />
                              {!isValid.her4_post && (
                                <span style={{ color: "red" }}>
                                  El texto debe tener como máximo 30 letras y
                                  espacios
                                </span>
                              )}
                            </td>
                            <td>
                              <Input
                                name="acth4_post"
                                type="text"
                                onChange={handleChange}
                                value={data.acth4_post}
                              />
                              {!isValid.acth4_post && (
                                <span style={{ color: "red" }}>
                                  El texto debe tener como máximo 30 letras y
                                  espacios
                                </span>
                              )}
                            </td>
                          </tr>
                        </tbody>
                      </Table>
                    </div>
                  </Container>
                </Row>
                <Button type="submit" className="btn btn-success" size="lg">
                  Guardar
                </Button>
              </Form>
            </TabPane>
            <TabPane tabId="5">
              <Form onSubmit={peticionPut} className="frm">
                <Row>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Iglesia nacional:</Label>
                      <Input
                        name="igle_post"
                        type="text"
                        onChange={handleChange}
                        value={data.igle_post}
                      />
                      {!isValid.igle_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={6}>
                    <FormGroup>
                      <Label>Junta mensual:</Label>
                      <Input
                        name="junmen_post"
                        type="text"
                        onChange={handleChange}
                        value={data.junmen_post}
                      />
                      {!isValid.junmen_post && (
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
                      <Label>congregación dependiente:</Label>
                      <Input
                        name="congdep_post"
                        type="text"
                        onChange={handleChange}
                        value={data.congdep_post}
                      />
                      {!isValid.congdep_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 30 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={4}>
                    <FormGroup>
                      <Label>Apellidos y nombre(s) del Pastor:</Label>
                      <Input
                        name="nompast_post"
                        type="text"
                        onChange={handleChange}
                        value={data.nompast_post}
                      />
                      {!isValid.nompast_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 150 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={4}>
                    <FormGroup>
                      <Label>N° Celular:</Label>
                      <Input
                        name="celpast_post"
                        type="text"
                        onChange={handleChange}
                        value={data.celpast_post}
                      />
                      {!isValid.celpast_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 150 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={12}>
                    <FormGroup>
                      <Label>¿Con quiénes de su familia se congrega?:</Label>
                      <Input
                        name="pregI1_post"
                        type="text"
                        onChange={handleChange}
                        value={data.pregI1_post}
                      />
                      {!isValid.pregI1_post && (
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
                      <Label>¿Desde cuándo se congrega y por qué?:</Label>
                      <Input
                        name="pregI2_post"
                        type="text"
                        onChange={handleChange}
                        value={data.pregI2_post}
                      />
                      {!isValid.pregI2_post && (
                        <span style={{ color: "red" }}>
                          El texto debe tener como máximo 150 letras y espacios
                        </span>
                      )}
                    </FormGroup>
                  </Col>
                </Row>
                <Row>
                  <Col md={12}>
                    <FormGroup>
                      <Label>
                        Describa su participación actual en la Iglesia:
                      </Label>
                      <Input
                        name="pregI3_post"
                        type="text"
                        onChange={handleChange}
                        value={data.pregI3_post}
                      />
                      {!isValid.pregI3_post && (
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
          </TabContent>
        </div>
      </div>
    </div>
  );
}

export default RegPost;
