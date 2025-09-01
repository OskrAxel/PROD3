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
  Alert,
  Spinner,
} from "reactstrap";
import "./bec.scss";
import axios from "axios";
import Swal from "sweetalert2";

function RegComp() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState({
    ///1. Información Datos Personales
    id: "",
    nombre: "",
    apellido: "",
    id_bec: "",
    anio_ing_bqef: "",
    ci_bec: "",
    exp_ci_bec: "",
    fec_nac_bec: "",
    edad_bec: "",
    nacio_bec: "",
    serv_mil_bec: "",
    celular: "",
    email: "",
    dir_bec: "",
    ///2. Formación Primaria y Secundaria
    inst_bec: "",
    tip_inst_bec: "",
    anio_grad_bec: "",
    prom_sec_bec: "",
    trab_col_bec: "",
    ///3. Proceso de Formación en Educación Superior
    inst_sup_bec: "",
    dir_sup_bec: "",
    tip_sup_bec: "",
    pag_sup_bec: "",
    anio_sup_bec: "",
    matri_sup_bec: "",
    carr_sup_bec: "",
    semanio_sup_bec: "",
    xq_sup_bec: "",
    quien_sup_bec: "",
    dura_sup_bec: "",
    turn_sup_bec: "",
    dist_sup_bec: "",
    transp_sup_bec: "",
    pago_alq_bec: "",
    otrasact_sup_bec: "",
    ///4. Datos de la Familia
    nom_pad_bec: "",
    edad_pad_bec: "",
    tel_pad_bec: "",
    ocu_pad_bec: "",
    ins_pad_bec: "",
    act_pad_bec: "",
    hor_pad_bec: "",
    ing_pad_bec: "",
    nom_mad_bec: "",
    edad_mad_bec: "",
    tel_mad_bec: "",
    ocu_mad_bec: "",
    ins_mad_bec: "",
    act_mad_bec: "",
    hor_mad_bec: "",
    ing_mad_bec: "",
    vive_padres_bec: "",
    cvive_padres_bec: "",
    solo_bec: "",
    fam_casa_bec: "",
    fam_alq_bec: "",
    casa_alq_bec: "",
    ayu_bec: "",
    quie_ayu_bec: "",
    num_her_bec: "",
    muj_her_bec: "",
    var_her_bec: "",
    ///5. Datos de su congregación
    igle_nac_bec: "",
    jmen_bec: "",
    cdep_bec: "",
    dat_pas_bec: "",
    cel_pas_bec: "",
    cong_fam_bec: "",
    dsd_cong_bec: "",
    part_igle_bec: "",
  });
  ///link api php
  const baseUrlB = "https://bqef-bo.com/api/B/apiBecario.php";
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
    anio_ing_bqef: { regex: /^\d{4,4}$/, isValid: true },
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
    inst_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,50}$/,
      isValid: true,
    },
    dir_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,50}$/,
      isValid: true,
    },
    pag_sup_bec: {
      regex: /^(10000(\.0+)?|([1-9]\d{0,3})(\.\d+)?|0(\.\d+)?|\.\d+)?$/,
      isValid: true,
    },
    anio_sup_bec: { regex: /^\d{4,4}$/, isValid: true },
    matri_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,30}$/,
      isValid: true,
    },
    carr_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,30}$/,
      isValid: true,
    },
    semanio_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,8}$/,
      isValid: true,
    },
    xq_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    quien_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    dura_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,8}$/,
      isValid: true,
    },
    dist_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,30}$/,
      isValid: true,
    },
    transp_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    pago_alq_bec: {
      regex: /^(10000(\.0+)?|([1-9]\d{0,3})(\.\d+)?|0(\.\d+)?|\.\d+)?$/,
      isValid: true,
    },
    otrasact_sup_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    ///4. Datos de la Familia
    nom_pad_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,50}$/,
      isValid: true,
    },
    edad_pad_bec: {
      regex: /^(?:1[01][0-9]|120|[1-9]?\d)(?:\.\d+)?$/,
      isValid: true,
    },
    tel_pad_bec: { regex: /^\d{8,12}$/, isValid: true },
    ocu_pad_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    ins_pad_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,50}$/,
      isValid: true,
    },
    act_pad_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    hor_pad_bec: {
      regex: /^([0-9]|1[0-9]|2[0-3](?:\.\d+)?)$/,
      isValid: true,
    },
    ing_pad_bec: {
      regex: /^(10000(\.0+)?|([1-9]\d{0,3})(\.\d+)?|0(\.\d+)?|\.\d+)?$/,
      isValid: true,
    },
    nom_mad_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,50}$/,
      isValid: true,
    },
    edad_mad_bec: {
      regex: /^(?:1[01][0-9]|120|[1-9]?\d)(?:\.\d+)?$/,
      isValid: true,
    },
    tel_mad_bec: { regex: /^\d{8,12}$/, isValid: true },
    ocu_mad_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    ins_mad_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,50}$/,
      isValid: true,
    },
    act_mad_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    hor_mad_bec: {
      regex: /^([0-9]|1[0-9]|2[0-3](?:\.\d+)?)$/,
      isValid: true,
    },
    ing_mad_bec: {
      regex: /^(10000(\.0+)?|([1-9]\d{0,3})(\.\d+)?|0(\.\d+)?|\.\d+)?$/,
      isValid: true,
    },
    vive_padres_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    cvive_padres_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    solo_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    fam_alq_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,20}$/,
      isValid: true,
    },
    casa_alq_bec: {
      regex: /^(10000(\.0+)?|([1-9]\d{0,3})(\.\d+)?|0(\.\d+)?|\.\d+)?$/,
      isValid: true,
    },
    quie_ayu_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    num_her_bec: {
      regex: /^(?:1[01][0-9]|50|[1-9]?\d)(?:\.\d+)?$/,
      isValid: true,
    },
    muj_her_bec: {
      regex: /^(?:1[01][0-9]|50|[1-9]?\d)(?:\.\d+)?$/,
      isValid: true,
    },
    var_her_bec: {
      regex: /^(?:1[01][0-9]|50|[1-9]?\d)(?:\.\d+)?$/,
      isValid: true,
    },
    ///5. Datos de su congregación
    igle_nac_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,50}$/,
      isValid: true,
    },
    jmen_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,50}$/,
      isValid: true,
    },
    cdep_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s/#,.&-]{1,50}$/,
      isValid: true,
    },
    dat_pas_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,50}$/,
      isValid: true,
    },
    cel_pas_bec: { regex: /^\d{8,12}$/, isValid: true },
    cong_fam_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
    dsd_cong_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ0-9\s]{1,50}$/,
      isValid: true,
    },
    part_igle_bec: {
      regex: /^[a-zA-ZñÑáéíóúüÁÉÍÓÚÜ\s]{1,30}$/,
      isValid: true,
    },
  };

  const [isValid, setIsValid] = useState({
    ///1. Información Datos Personales
    nombre: true,
    apellido: true,
    anio_ing_bqef: true,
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
    inst_sup_bec: true,
    dir_sup_bec: true,
    pag_sup_bec: true,
    anio_sup_bec: true,
    matri_sup_bec: true,
    carr_sup_bec: true,
    semanio_sup_bec: true,
    xq_sup_bec: true,
    quien_sup_bec: true,
    dura_sup_bec: true,
    dist_sup_bec: true,
    transp_sup_bec: true,
    pago_alq_bec: true,
    otrasact_sup_bec: true,
    ///4. Datos de la Familia
    nom_pad_bec: true,
    edad_pad_bec: true,
    tel_pad_bec: true,
    ocu_pad_bec: true,
    ins_pad_bec: true,
    act_pad_bec: true,
    hor_pad_bec: true,
    ing_pad_bec: true,
    nom_mad_bec: true,
    edad_mad_bec: true,
    tel_mad_bec: true,
    ocu_mad_bec: true,
    ins_mad_bec: true,
    act_mad_bec: true,
    hor_mad_bec: true,
    ing_mad_bec: true,
    vive_padres_bec: true,
    cvive_padres_bec: true,
    solo_bec: true,
    fam_alq_bec: true,
    casa_alq_bec: true,
    quie_ayu_bec: true,
    num_her_bec: true,
    muj_her_bec: true,
    var_her_bec: true,
    ///5. Datos de su congregación
    igle_nac_bec: true,
    jmen_bec: true,
    cdep_bec: true,
    dat_pas_bec: true,
    cel_pas_bec: true,
    cong_fam_bec: true,
    dsd_cong_bec: true,
    part_igle_bec: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevState) => ({ ...prevState, [name]: value }));

    const isValidValue = validation[name].regex.test(value);
    setIsValid((prevState) => ({ ...prevState, [name]: isValidValue }));
  };

  ////Datos usuario Becario
  const peticionGet = async () => {
    setLoading(true);
    setError("");
    const BecId = sessionStorage.getItem("iduser");
    try {
      const res = await axios.get(`${baseUrlB}?action=getinfoBec&id=${BecId}`);
      const infoBecArray =
        res.data.InfoBecario && Array.isArray(res.data.InfoBecario)
          ? res.data.InfoBecario
          : [];
      // console.log("Datos Obtenidos:", res.data);
      if (infoBecArray.length > 0) {
        setData(infoBecArray[0]);
      } else {
        setData({});
      }
    } catch (error) {
      console.log(error);
      setError("Error al cargar los datos");
      mostrarMensajeError("Error al obtener datos del usuario");
    } finally {
      setLoading(false);
    }
  };
  /////Modificar Constraseña Becario
  const peticionPut = async () => {
    const dataToSend = {
      nombre: data.nombre,
      apellido: data.apellido,
      id_bec: data.id_bec,
      anio_ing_bqef: data.anio_ing_bqef,
      ci_bec: data.ci_bec,
      exp_ci_bec: data.exp_ci_bec,
      fec_nac_bec: data.fec_nac_bec,
      edad_bec: data.edad_bec,
      nacio_bec: data.nacio_bec,
      serv_mil_bec: data.serv_mil_bec,
      celular: data.celular,
      email: data.email,
      dir_bec: data.dir_bec,
      inst_bec: data.inst_bec,
      tip_inst_bec: data.tip_inst_bec,
      anio_grad_bec: data.anio_grad_bec,
      prom_sec_bec: data.prom_sec_bec,
      trab_col_bec: data.trab_col_bec,
      inst_sup_bec: data.inst_sup_bec,
      dir_sup_bec: data.dir_sup_bec,
      tip_sup_bec: data.tip_sup_bec,
      pag_sup_bec: data.pag_sup_bec,
      anio_sup_bec: data.anio_sup_bec,
      matri_sup_bec: data.matri_sup_bec,
      carr_sup_bec: data.carr_sup_bec,
      semanio_sup_bec: data.semanio_sup_bec,
      xq_sup_bec: data.xq_sup_bec,
      quien_sup_bec: data.quien_sup_bec,
      dura_sup_bec: data.dura_sup_bec,
      turn_sup_bec: data.turn_sup_bec,
      dist_sup_bec: data.dist_sup_bec,
      transp_sup_bec: data.transp_sup_bec,
      pago_alq_bec: data.pago_alq_bec,
      otrasact_sup_bec: data.otrasact_sup_bec,
      nom_pad_bec: data.nom_pad_bec,
      edad_pad_bec: data.edad_pad_bec,
      tel_pad_bec: data.tel_pad_bec,
      ocu_pad_bec: data.ocu_pad_bec,
      ins_pad_bec: data.ins_pad_bec,
      act_pad_bec: data.act_pad_bec,
      hor_pad_bec: data.hor_pad_bec,
      ing_pad_bec: data.ing_pad_bec,
      nom_mad_bec: data.nom_mad_bec,
      edad_mad_bec: data.edad_mad_bec,
      tel_mad_bec: data.tel_mad_bec,
      ocu_mad_bec: data.ocu_mad_bec,
      ins_mad_bec: data.ins_mad_bec,
      act_mad_bec: data.act_mad_bec,
      hor_mad_bec: data.hor_mad_bec,
      ing_mad_bec: data.ing_mad_bec,
      vive_padres_bec: data.vive_padres_bec,
      cvive_padres_bec: data.cvive_padres_bec,
      solo_bec: data.solo_bec,
      fam_casa_bec: data.fam_casa_bec,
      fam_alq_bec: data.fam_alq_bec,
      casa_alq_bec: data.casa_alq_bec,
      ayu_bec: data.ayu_bec,
      quie_ayu_bec: data.quie_ayu_bec,
      num_her_bec: data.num_her_bec,
      muj_her_bec: data.muj_her_bec,
      var_her_bec: data.var_her_bec,
      igle_nac_bec: data.igle_nac_bec,
      jmen_bec: data.jmen_bec,
      cdep_bec: data.cdep_bec,
      dat_pas_bec: data.dat_pas_bec,
      cel_pas_bec: data.cel_pas_bec,
      cong_fam_bec: data.cong_fam_bec,
      dsd_cong_bec: data.dsd_cong_bec,
      part_igle_bec: data.part_igle_bec,
      usu_modificacion: data.id_bec,
    };

    // console.log("id_bec:", data.id_bec);
    // console.log("Datos a enviar:", dataToSend);

    try {
      // const response =
      await axios.put(
        `${baseUrlB}?action=updateDatosBec
        `,
        dataToSend,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      // console.log("Respuesta del servidor:", response.data);

      // Actualizar el estado dataAdm con la nueva contraseña
      setData((prevDataAdm) => ({
        ...prevDataAdm,
        nombre: data.nombre,
        apellido: data.apellido,
        id_bec: data.id_bec,
        anio_ing_bqef: data.anio_ing_bqef,
        ci_bec: data.ci_bec,
        exp_ci_bec: data.exp_ci_bec,
        fec_nac_bec: data.fec_nac_bec,
        edad_bec: data.edad_bec,
        nacio_bec: data.nacio_bec,
        serv_mil_bec: data.serv_mil_bec,
        celular: data.celular,
        email: data.email,
        dir_bec: data.dir_bec,
        inst_bec: data.inst_bec,
        tip_inst_bec: data.tip_inst_bec,
        anio_grad_bec: data.anio_grad_bec,
        prom_sec_bec: data.prom_sec_bec,
        trab_col_bec: data.trab_col_bec,
        inst_sup_bec: data.inst_sup_bec,
        dir_sup_bec: data.dir_sup_bec,
        tip_sup_bec: data.tip_sup_bec,
        pag_sup_bec: data.pag_sup_bec,
        anio_sup_bec: data.anio_sup_bec,
        matri_sup_bec: data.matri_sup_bec,
        carr_sup_bec: data.carr_sup_bec,
        semanio_sup_bec: data.semanio_sup_bec,
        xq_sup_bec: data.xq_sup_bec,
        quien_sup_bec: data.quien_sup_bec,
        dura_sup_bec: data.dura_sup_bec,
        turn_sup_bec: data.turn_sup_bec,
        dist_sup_bec: data.dist_sup_bec,
        transp_sup_bec: data.transp_sup_bec,
        pago_alq_bec: data.pago_alq_bec,
        otrasact_sup_bec: data.otrasact_sup_bec,
        nom_pad_bec: data.nom_pad_bec,
        edad_pad_bec: data.edad_pad_bec,
        tel_pad_bec: data.tel_pad_bec,
        ocu_pad_bec: data.ocu_pad_bec,
        ins_pad_bec: data.ins_pad_bec,
        act_pad_bec: data.act_pad_bec,
        hor_pad_bec: data.hor_pad_bec,
        ing_pad_bec: data.ing_pad_bec,
        nom_mad_bec: data.nom_mad_bec,
        edad_mad_bec: data.edad_mad_bec,
        tel_mad_bec: data.tel_mad_bec,
        ocu_mad_bec: data.ocu_mad_bec,
        ins_mad_bec: data.ins_mad_bec,
        act_mad_bec: data.act_mad_bec,
        hor_mad_bec: data.hor_mad_bec,
        ing_mad_bec: data.ing_mad_bec,
        vive_padres_bec: data.vive_padres_bec,
        cvive_padres_bec: data.cvive_padres_bec,
        solo_bec: data.solo_bec,
        fam_casa_bec: data.fam_casa_bec,
        fam_alq_bec: data.fam_alq_bec,
        casa_alq_bec: data.casa_alq_bec,
        ayu_bec: data.ayu_bec,
        quie_ayu_bec: data.quie_ayu_bec,
        num_her_bec: data.num_her_bec,
        muj_her_bec: data.muj_her_bec,
        var_her_bec: data.var_her_bec,
        igle_nac_bec: data.igle_nac_bec,
        jmen_bec: data.jmen_bec,
        cdep_bec: data.cdep_bec,
        dat_pas_bec: data.dat_pas_bec,
        cel_pas_bec: data.cel_pas_bec,
        cong_fam_bec: data.cong_fam_bec,
        dsd_cong_bec: data.dsd_cong_bec,
        part_igle_bec: data.part_igle_bec,
        usu_modificacion: data.id_bec,
      }));
      peticionGet();
      mostrarAlertaU();
    } catch (error) {
      console.error("Error en peticionPut:", error);
      mostrarAlertaE();
    }
  };
  // ////Modificar datos Becario
  // const peticionPut = async () => {
  //   var f = new FormData();
  //   f.append("nombre", data.nombre);
  //   f.append("apellido", data.apellido);
  //   f.append("anio_ing_bqef", data.anio_ing_bqef);
  //   f.append("ci_bec", data.ci_bec);
  //   f.append("exp_ci_bec", data.exp_ci_bec);
  //   f.append("fec_nac_bec", data.fec_nac_bec);
  //   f.append("edad_bec", data.edad_bec);
  //   f.append("nacio_bec", data.nacio_bec);
  //   f.append("serv_mil_bec", data.serv_mil_bec);
  //   f.append("celular", data.celular);
  //   f.append("email", data.email);
  //   f.append("dir_bec", data.dir_bec);
  //   f.append("inst_bec", data.inst_bec);
  //   f.append("tip_inst_bec", data.tip_inst_bec);
  //   f.append("anio_grad_bec", data.anio_grad_bec);
  //   f.append("prom_sec_bec", data.prom_sec_bec);
  //   f.append("trab_col_bec", data.trab_col_bec);
  //   f.append("inst_sup_bec", data.inst_sup_bec);
  //   f.append("dir_sup_bec", data.dir_sup_bec);
  //   f.append("tip_sup_bec", data.tip_sup_bec);
  //   f.append("pag_sup_bec", data.pag_sup_bec);
  //   f.append("anio_sup_bec", data.anio_sup_bec);
  //   f.append("matri_sup_bec", data.matri_sup_bec);
  //   f.append("carr_sup_bec", data.carr_sup_bec);
  //   f.append("semanio_sup_bec", data.semanio_sup_bec);
  //   f.append("xq_sup_bec", data.xq_sup_bec);
  //   f.append("quien_sup_bec", data.quien_sup_bec);
  //   f.append("dura_sup_bec", data.dura_sup_bec);
  //   f.append("turn_sup_bec", data.turn_sup_bec);
  //   f.append("dist_sup_bec", data.dist_sup_bec);
  //   f.append("transp_sup_bec", data.transp_sup_bec);
  //   f.append("pago_alq_bec", data.pago_alq_bec);
  //   f.append("otrasact_sup_bec", data.otrasact_sup_bec);
  //   f.append("nom_pad_bec", data.nom_pad_bec);
  //   f.append("edad_pad_bec", data.edad_pad_bec);
  //   f.append("tel_pad_bec", data.tel_pad_bec);
  //   f.append("ocu_pad_bec", data.ocu_pad_bec);
  //   f.append("ins_pad_bec", data.ins_pad_bec);
  //   f.append("act_pad_bec", data.act_pad_bec);
  //   f.append("hor_pad_bec", data.hor_pad_bec);
  //   f.append("ing_pad_bec", data.ing_pad_bec);
  //   f.append("nom_mad_bec", data.nom_mad_bec);
  //   f.append("edad_mad_bec", data.edad_mad_bec);
  //   f.append("tel_mad_bec", data.tel_mad_bec);
  //   f.append("ocu_mad_bec", data.ocu_mad_bec);
  //   f.append("ins_mad_bec", data.ins_mad_bec);
  //   f.append("act_mad_bec", data.act_mad_bec);
  //   f.append("hor_mad_bec", data.hor_mad_bec);
  //   f.append("ing_mad_bec", data.ing_mad_bec);
  //   f.append("vive_padres_bec", data.vive_padres_bec);
  //   f.append("cvive_padres_bec", data.cvive_padres_bec);
  //   f.append("solo_bec", data.solo_bec);
  //   f.append("fam_casa_bec", data.fam_casa_bec);
  //   f.append("fam_alq_bec", data.fam_alq_bec);
  //   f.append("casa_alq_bec", data.casa_alq_bec);
  //   f.append("ayu_bec", data.ayu_bec);
  //   f.append("quie_ayu_bec", data.quie_ayu_bec);
  //   f.append("num_her_bec", data.num_her_bec);
  //   f.append("muj_her_bec", data.muj_her_bec);
  //   f.append("var_her_bec", data.var_her_bec);
  //   f.append("igle_nac_bec", data.igle_nac_bec);
  //   f.append("jmen_bec", data.jmen_bec);
  //   f.append("cdep_bec", data.cdep_bec);
  //   f.append("dat_pas_bec", data.dat_pas_bec);
  //   f.append("cel_pas_bec", data.cel_pas_bec);
  //   f.append("cong_fam_bec", data.cong_fam_bec);
  //   f.append("dsd_cong_bec", data.dsd_cong_bec);
  //   f.append("part_igle_bec", data.part_igle_bec);
  //   f.append("part_igle_bec", data.part_igle_bec);
  //   f.append("usu_modificacion", data.id_bec);
  //   // Añade la señal de método PUT
  //   f.append("METHOD", "PUT");
  //   await axios
  //     .post(`https://bqef-bo.com/api/B/regB.php`, f, {
  //       params: { id_bec: data.id_bec },
  //     })
  //     .then((response) => {
  //       // console.log(response.data);
  //       setData(response);
  //       peticionGet();
  //       mostrarAlertaU();
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //       mostrarAlertaE();
  //     });
  // };
  useEffect(() => {
    peticionGet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  ////ALERTAS
  const mostrarMensajeError = (mensaje) => {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: mensaje,
      timer: 5000, // cerrar automáticamente el mensaje de error después de 5 segundos
    });
  };
  const mostrarAlertaU = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Éxito!",
      text: "Registro Actualizado.",
      timer: 5000,
      icon: "success",
    });
  };
  const mostrarAlertaE = () => {
    Swal.fire({
      confirmButtonColor: "#2E8B57",
      title: "Error!",
      text: "Datos no modificados.",
      timer: 5000,
      icon: "danger",
    });
  };
  ////Carga
  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner color="primary" />
        Cargando...
      </div>
    );
  }

  if (error) {
    return <Alert color="danger">{error}</Alert>;
  }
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
            <Col md={6}>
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
            <Col md={2}>
              <FormGroup>
                <Label>Año Ingreso BQEF:</Label>
                <Input
                  disabled
                  name="anio_ing_bqef"
                  type="number"
                  onChange={handleChange}
                  value={data.anio_ing_bqef}
                />
                {!isValid.anio_ing_bqef && (
                  <span style={{ color: "red" }}>Formato no válido</span>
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
                  name="inst_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.inst_sup_bec}
                />
                {!isValid.inst_sup_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 50 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Dirección de la Institución:</Label>
                <Input
                  name="dir_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.dir_sup_bec}
                />
                {!isValid.dir_sup_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 50 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Tipo de Institución:</Label>
                <Input
                  name="tip_sup_bec"
                  type="select"
                  onChange={handleChange}
                  value={data.tip_sup_bec}
                >
                  <option value="">Seleccionar</option>{" "}
                  {/* Opción por defecto */}
                  <option value="Público">Público</option>
                  <option value="Particular">Particular</option>
                </Input>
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
                  name="pag_sup_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.pag_sup_bec}
                />
                {!isValid.pag_sup_bec && (
                  <span style={{ color: "red" }}>Formato inválido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Año de ingreso a la Institución: :</Label>
                <Input
                  name="anio_sup_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.anio_sup_bec}
                />
                {!isValid.anio_sup_bec && (
                  <span style={{ color: "red" }}>Formato inválido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Nº de Matricula:</Label>
                <Input
                  name="matri_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.matri_sup_bec}
                />
                {!isValid.matri_sup_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 caracteres y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Carrera:</Label>
                <Input
                  name="carr_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.carr_sup_bec}
                />
                {!isValid.carr_sup_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Semestre/ año que cursa:</Label>
                <Input
                  name="semanio_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.semanio_sup_bec}
                />
                {!isValid.semanio_sup_bec && (
                  <span style={{ color: "red" }}>
                    Máximo hasta 8 caracteres
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={3}>
              <FormGroup>
                <Label>
                  Promedio semestral o anual de tu estudio<b>(REVISAR)</b>:
                </Label>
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
                  name="xq_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.xq_sup_bec}
                />
                {!isValid.xq_sup_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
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
                  name="quien_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.quien_sup_bec}
                />
                {!isValid.quien_sup_bec && (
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
                <Label>
                  ¿Cuántos semestres o años de estudio es la carrera?:
                </Label>
                <Input
                  name="dura_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.dura_sup_bec}
                />
                {!isValid.dura_sup_bec && (
                  <span style={{ color: "red" }}>Máximo hasta 8 letras</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Turno de Estudio:</Label>
                <Input
                  name="turn_sup_bec"
                  type="select"
                  onChange={handleChange}
                  value={data.turn_sup_bec}
                >
                  <option value="">Seleccionar</option>{" "}
                  {/* Opción por defecto */}
                  <option value="Mañana">Mañana</option>
                  <option value="Tarde">Tarde</option>
                  <option value="Noche">Noche</option>
                </Input>
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>Distancia de casa a la Institución de estudio:</Label>
                <Input
                  name="dist_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.dist_sup_bec}
                />
                {!isValid.dist_sup_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 caracteres y espacios
                  </span>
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
                  name="transp_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.transp_sup_bec}
                />
                {!isValid.transp_sup_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 20 letras y espacios
                  </span>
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
                  name="pago_alq_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.pago_alq_bec}
                />
                {!isValid.pago_alq_bec && (
                  <span style={{ color: "red" }}>Formato inválido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>¿Otras actividades fuera del estudio?:</Label>
                <Input
                  name="otrasact_sup_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.otrasact_sup_bec}
                />
                {!isValid.otrasact_sup_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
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
                  name="nom_pad_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.nom_pad_bec}
                />
                {!isValid.nom_pad_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 50 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={1}>
              <FormGroup>
                <Label>Edad:</Label>
                <Input
                  name="edad_pad_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.edad_pad_bec}
                />
                {!isValid.edad_pad_bec && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
            <Col md={1}>
              <FormGroup>
                <Label>N° de Celular:</Label>
                <Input
                  name="tel_pad_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.tel_pad_bec}
                />
                {!isValid.tel_pad_bec && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Profesión:</Label>
                <Input
                  name="ocu_pad_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.ocu_pad_bec}
                />
                {!isValid.ocu_pad_bec && (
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
                  name="ins_pad_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.ins_pad_bec}
                />
                {!isValid.ins_pad_bec && (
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
                  name="act_pad_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.act_pad_bec}
                />
                {!isValid.act_pad_bec && (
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
                  name="hor_pad_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.hor_pad_bec}
                />
                {!isValid.hor_pad_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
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
                  name="ing_pad_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.ing_pad_bec}
                />
                {!isValid.ing_pad_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Apellidos y Nombre(s) de la Madre:</Label>
                <Input
                  name="nom_mad_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.nom_mad_bec}
                />
                {!isValid.nom_mad_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 50 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={1}>
              <FormGroup>
                <Label>Edad:</Label>
                <Input
                  name="edad_mad_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.edad_mad_bec}
                />
                {!isValid.edad_mad_bec && (
                  <span style={{ color: "red" }}>Deben ser solo números</span>
                )}
              </FormGroup>
            </Col>
            <Col md={1}>
              <FormGroup>
                <Label>N° de Celular:</Label>
                <Input
                  name="tel_mad_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.tel_mad_bec}
                />
                {!isValid.tel_mad_bec && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={3}>
              <FormGroup>
                <Label>Profesión:</Label>
                <Input
                  name="ocu_mad_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.ocu_mad_bec}
                />
                {!isValid.ocu_mad_bec && (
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
                  name="ins_mad_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.ins_mad_bec}
                />
                {!isValid.ins_mad_bec && (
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
                  name="act_mad_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.act_mad_bec}
                />
                {!isValid.act_mad_bec && (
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
                  name="hor_mad_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.hor_mad_bec}
                />
                {!isValid.hor_mad_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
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
                  name="ing_mad_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.ing_mad_bec}
                />
                {!isValid.ing_mad_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label>¿Dónde viven actualmente sus padres?:</Label>
                <Input
                  name="vive_padres_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.vive_padres_bec}
                />
                {!isValid.vive_padres_bec && (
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
                  name="cvive_padres_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.cvive_padres_bec}
                />
                {!isValid.cvive_padres_bec && (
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
                  name="solo_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.solo_bec}
                />
                {!isValid.solo_bec && (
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
                  name="fam_casa_bec"
                  type="select"
                  onChange={handleChange}
                  value={data.fam_casa_bec}
                >
                  <option value="">Seleccionar</option>{" "}
                  {/* Opción por defecto */}
                  <option value="Si">Si</option>
                  <option value="No">No</option>
                </Input>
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
                  name="fam_alq_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.fam_alq_bec}
                />
                {!isValid.fam_alq_bec && (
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
                  name="casa_alq_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.casa_alq_bec}
                />
                {!isValid.casa_alq_bec && (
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
                  name="ayu_bec"
                  type="select"
                  onChange={handleChange}
                  value={data.ayu_bec}
                >
                  <option value="">Seleccionar</option>{" "}
                  {/* Opción por defecto */}
                  <option value="Si">Si</option>
                  <option value="No">No</option>
                </Input>
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>¿Quién fue o quiénes fueron?:</Label>
                <Input
                  name="quie_ayu_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.quie_ayu_bec}
                />
                {!isValid.quie_ayu_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
          </Row>
          <Row>
            <Col md={2}>
              <FormGroup>
                <Label>Nº Total de Hermanos/as:</Label>
                <Input
                  name="num_her_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.num_her_bec}
                />
                {!isValid.num_her_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Nº Mujeres: :</Label>
                <Input
                  name="muj_her_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.muj_her_bec}
                />
                {!isValid.muj_her_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Nº Varones:</Label>
                <Input
                  name="var_her_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.var_her_bec}
                />
                {!isValid.var_her_bec && (
                  <span style={{ color: "red" }}>Formato no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>
                  Promedio semestral o anual de tu estudio<b>(REVISAR)</b>:
                </Label>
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
          </Row>
          {/* Beca Information */}
          <h2>5. Datos de su congregación</h2>
          <Row>
            <Col md={4}>
              <FormGroup>
                <Label>Iglesia Nacional:</Label>
                <Input
                  name="igle_nac_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.igle_nac_bec}
                />
                {!isValid.igle_nac_bec && (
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
                  name="jmen_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.jmen_bec}
                />
                {!isValid.jmen_bec && (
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
                  name="cdep_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.cdep_bec}
                />
                {!isValid.cdep_bec && (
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
                <Label>Apellidos y nombre(s) del Pastor:</Label>
                <Input
                  name="dat_pas_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.dat_pas_bec}
                />
                {!isValid.dat_pas_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 30 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={2}>
              <FormGroup>
                <Label>Nº de Celular:</Label>
                <Input
                  name="cel_pas_bec"
                  type="number"
                  onChange={handleChange}
                  value={data.cel_pas_bec}
                />
                {!isValid.cel_pas_bec && (
                  <span style={{ color: "red" }}>Número celular no válido</span>
                )}
              </FormGroup>
            </Col>
            <Col md={4}>
              <FormGroup>
                <Label>¿Con quiénes de su familia se congrega?:</Label>
                <Input
                  name="cong_fam_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.cong_fam_bec}
                />
                {!isValid.cong_fam_bec && (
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
                <Label>¿Desde cuándo se congrega y por qué?:</Label>
                <Input
                  name="dsd_cong_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.dsd_cong_bec}
                />
                {!isValid.dsd_cong_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 50 letras y espacios
                  </span>
                )}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label>Describa su participación actual en la Iglesia:</Label>
                <Input
                  name="part_igle_bec"
                  type="text"
                  onChange={handleChange}
                  value={data.part_igle_bec}
                />
                {!isValid.part_igle_bec && (
                  <span style={{ color: "red" }}>
                    El texto debe tener como máximo 50 letras y espacios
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
              !isValid.anio_ing_bqef ||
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
              !isValid.inst_sup_bec ||
              !isValid.dir_sup_bec ||
              !isValid.pag_sup_bec ||
              !isValid.anio_sup_bec ||
              !isValid.matri_sup_bec ||
              !isValid.carr_sup_bec ||
              !isValid.semanio_sup_bec ||
              !isValid.xq_sup_bec ||
              !isValid.quien_sup_bec ||
              !isValid.dura_sup_bec ||
              !isValid.dist_sup_bec ||
              !isValid.transp_sup_bec ||
              !isValid.pago_alq_bec ||
              !isValid.otrasact_sup_bec ||
              ///4. Datos de la Familia
              !isValid.nom_pad_bec ||
              !isValid.edad_pad_bec ||
              !isValid.tel_pad_bec ||
              !isValid.ocu_pad_bec ||
              !isValid.ins_pad_bec ||
              !isValid.act_pad_bec ||
              !isValid.hor_pad_bec ||
              !isValid.ing_pad_bec ||
              !isValid.nom_mad_bec ||
              !isValid.edad_mad_bec ||
              !isValid.tel_mad_bec ||
              !isValid.ocu_mad_bec ||
              !isValid.ins_mad_bec ||
              !isValid.act_mad_bec ||
              !isValid.hor_mad_bec ||
              !isValid.ing_mad_bec ||
              !isValid.vive_padres_bec ||
              !isValid.cvive_padres_bec ||
              !isValid.solo_bec ||
              !isValid.fam_alq_bec ||
              !isValid.casa_alq_bec ||
              !isValid.quie_ayu_bec ||
              !isValid.num_her_bec ||
              !isValid.muj_her_bec ||
              !isValid.var_her_bec ||
              ///5. Datos de su congregación
              !isValid.igle_nac_bec ||
              !isValid.jmen_bec ||
              !isValid.cdep_bec ||
              !isValid.dat_pas_bec ||
              !isValid.cel_pas_bec ||
              !isValid.cong_fam_bec ||
              !isValid.dsd_cong_bec ||
              !isValid.part_igle_bec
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
