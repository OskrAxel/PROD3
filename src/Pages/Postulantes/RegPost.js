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
  const [formData, setFormData] = useState({
    //1. Información Personal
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
  // Manejo de cambios en los campos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const steps = [
    {
      title: "Paso 1",
      content: (
        <>
          <Label for="nombre_post">INFORMACION DE DATOS PERSONALES:</Label>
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
          </FormGroup>
          <FormGroup>
            <Label for="ci_bec_post" className="sr-only">
              Nº Carnet de Identidad:
            </Label>
            <Input
              type="text"
              name="ci_bec_post"
              placeholder="Número CI"
              id="ci_bec_post"
              value={formData.ci_bec_post}
              onChange={handleChange}
            />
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
          </FormGroup>
          <FormGroup>
            <Label for="servmil_post" className="sr-only">
              Año que prestó su Servicio Militar:
            </Label>
            <Input
              type="text"
              name="servmil_post"
              placeholder="Año servicio"
              id="servmil_post"
              value={formData.servmil_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="celular_post" className="sr-only">
              Nº de Celular:
            </Label>
            <Input
              type="text"
              name="celular_post"
              placeholder="Número celular"
              id="celular_post"
              value={formData.celular_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="email_post" className="sr-only">
              Correo Electrónico:
            </Label>
            <Input
              type="text"
              name="email_post"
              placeholder="Email"
              id="email_post"
              value={formData.email_post}
              onChange={handleChange}
            />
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
          </FormGroup>
          <FormGroup>
            <Label for="tipcol_post">Tipo:</Label>
            <Input
              type="select"
              name="tipcol_post"
              id="tipcol_post"
              value={formData.tipcol_post}
              onChange={handleChange}>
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
              type="text"
              name="gradcol_post"
              placeholder="Año promoción"
              id="gradcol_post"
              value={formData.gradcol_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="prom_post" className="sr-only">
              ¿Cuál es el promedio de calificaciones que obtuviste en 6to. de
              secudaria?
            </Label>
            <Input
              type="text"
              name="prom_post"
              placeholder="Promedio"
              id="prom_post"
              value={formData.prom_post}
              onChange={handleChange}
            />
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
          </FormGroup>
          <FormGroup>
            <Label for="tipinst_post">Tipo de Institución:</Label>
            <Input
              type="select"
              name="tipinst_post"
              id="tipinst_post"
              value={formData.tipinst_post}
              onChange={handleChange}>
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
              type="text"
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
          </FormGroup>
          <FormGroup>
            <Label for="semanio_post" className="sr-only">
              Semestre/ año que cursa:
            </Label>
            <Input
              type="text"
              name="semanio_post"
              placeholder="Escribe..."
              id="semanio_post"
              value={formData.semanio_post}
              onChange={handleChange}
            />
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
          </FormGroup>
          <FormGroup>
            <Label for="turnstu_post">Turno de Estudio:</Label>
            <Input
              type="select"
              name="turnstu_post"
              id="turnstu_post"
              value={formData.turnstu_post}
              onChange={handleChange}>
              <option value="">Seleccionar</option> {/* Opción por defecto */}
              <option value="publico">Mañana</option>
              <option value="particular">Tarde</option>
              <option value="particular">Noche</option>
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
          </FormGroup>
          <FormGroup>
            <Label for="edadp_post" className="sr-only">
              Edad:
            </Label>
            <Input
              type="text"
              name="edadp_post"
              placeholder="Escribe..."
              id="edadp_post"
              value={formData.edadp_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="celp_post" className="sr-only">
              Nº de celular:
            </Label>
            <Input
              type="text"
              name="celp_post"
              placeholder="Escribe..."
              id="celp_post"
              value={formData.celp_post}
              onChange={handleChange}
            />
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
          </FormGroup>
          <FormGroup>
            <Label for="htrabp_post" className="sr-only">
              ¿Cuántas horas al día trabaja?
            </Label>
            <Input
              type="text"
              name="htrabp_post"
              placeholder="Escribe..."
              id="htrabp_post"
              value={formData.htrabp_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="ingp_post" className="sr-only">
              ¿Con cuánto de ingreso económico mensual sostiene a la familia?
            </Label>
            <Input
              type="text"
              name="ingp_post"
              placeholder="Escribe..."
              id="ingp_post"
              value={formData.ingp_post}
              onChange={handleChange}
            />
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
          </FormGroup>
          <FormGroup>
            <Label for="edadm_post" className="sr-only">
              Edad:
            </Label>
            <Input
              type="text"
              name="edadm_post"
              placeholder="Escribe..."
              id="edadm_post"
              value={formData.edadm_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="celm_post" className="sr-only">
              Nº de celular:
            </Label>
            <Input
              type="text"
              name="celm_post"
              placeholder="Escribe..."
              id="celm_post"
              value={formData.celm_post}
              onChange={handleChange}
            />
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
          </FormGroup>
          <FormGroup>
            <Label for="htrabm_post" className="sr-only">
              ¿Cuántas horas al día trabaja?
            </Label>
            <Input
              type="text"
              name="htrabm_post"
              placeholder="Escribe..."
              id="htrabm_post"
              value={formData.htrabm_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="ingm_post" className="sr-only">
              ¿Con cuánto de ingreso económico mensual sostiene a la familia?
            </Label>
            <Input
              type="text"
              name="ingm_post"
              placeholder="Escribe..."
              id="ingm_post"
              value={formData.ingm_post}
              onChange={handleChange}
            />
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
              onChange={handleChange}>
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
              onChange={handleChange}>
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
              type="text"
              name="pagalq_post"
              placeholder="Escribe..."
              id="pagalq_post"
              value={formData.pagalq_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="ayubec_post" className="sr-only">
              ¿Alguien de su familia recibió la ayuda de la Fundación Quakera
              para la Educación en Bolivia?
            </Label>
            <Input
              type="text"
              name="ayubec_post"
              placeholder="Escribe..."
              id="ayubec_post"
              value={formData.ayubec_post}
              onChange={handleChange}
            />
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
          </FormGroup>
          <FormGroup>
            <Label for="herm_post" className="sr-only">
              Nº Total de Hermanos/as:
            </Label>
            <Input
              type="text"
              name="herm_post"
              placeholder="Escribe..."
              id="herm_post"
              value={formData.herm_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="hermm_post" className="sr-only">
              Nº Mujeres:
            </Label>
            <Input
              type="text"
              name="hermm_post"
              placeholder="Escribe..."
              id="hermm_post"
              value={formData.hermm_post}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <Label for="hermv_post" className="sr-only">
              Nº Varones:
            </Label>
            <Input
              type="text"
              name="hermv_post"
              placeholder="Escribe..."
              id="hermv_post"
              value={formData.hermv_post}
              onChange={handleChange}
            />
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
                  </FormGroup>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      title: "Fin",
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
          </FormGroup>
          <FormGroup>
            <Label for="pregI1_post" className="sr-only">
              ¿Con quiénes de su familia se congrega?
            </Label>
            <Input
              type="text"
              name="pregI1_post"
              placeholder="Escribe..."
              id="pregI1_post"
              value={formData.pregI1_post}
              onChange={handleChange}
            />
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
      !formData.nombre_post ||
      !formData.apellido_post ||
      !formData.fec_bec_post ||
      !formData.exp_bec_post ||
      !formData.edad_post ||
      !formData.servmil_post ||
      !formData.celular_post ||
      !formData.ci_bec_post ||
      !formData.nacion_post ||
      !formData.email_post ||
      !formData.dir_post ||
      !formData.inst_post ||
      !formData.tipcol_post ||
      !formData.gradcol_post ||
      !formData.prom_post ||
      !formData.trab_post ||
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
      !formData.promA3_post ||
      !formData.promA4_post ||
      !formData.xqcarr_post ||
      !formData.gast_post ||
      !formData.semanio_post ||
      !formData.turnstu_post ||
      !formData.diststu_post ||
      !formData.xqmedio_post ||
      !formData.cuartpag_post ||
      !formData.otract_post ||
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
      title: "Éxito!",
      text: "Hubo un error al guardar la información",
      timer: 5000,
      icon: "danger",
    });
  };
  const mostrarAlertaT = () => {
    Swal.fire({
      confirmButtonColor: "#ffc107",
      title: "Éxito!",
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
          className="">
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
                  }}></div>
              </div>
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`f1-step ${
                    currentStep === index ? "active" : ""
                  }`}>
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
                  <Button type="button" color="primary" onClick={nextStep}>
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
