import React, { useState, useEffect } from "react";
import { Table, Button, Input } from "reactstrap";
import * as FaIcons from "react-icons/fa";
import axios from "axios";
import "../Bec/bec.scss";
import { Link } from "react-router-dom";

function ListPat() {
  const baseUrl = `https://bqef-bo.com/api/P/cruP.php`;
  const [dataP, setDataP] = useState([]);

  useEffect(() => {
    const peticionGet = async () => {
      await axios
        .get(baseUrl)
        .then((response) => {
          //console.log(response.data);;
          setDataP(response.data);
          setTablaUsuarios(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    };
    peticionGet();
  }, []);

  ////BARRA BUSQUEDA
  const [busqueda, setBusqueda] = useState("");
  const [tablaUsuarios, setTablaUsuarios] = useState([]);

  const handleChangeB = (e) => {
    setBusqueda(e.target.value);
    filtrar(e.target.value);
  };

  const filtrar = (terminoBusqueda) => {
    var resultadosBusqueda = tablaUsuarios.filter((elemento) => {
      if (
        elemento.nombre
          .toString()
          .toLowerCase()
          .includes(terminoBusqueda.toLowerCase()) ||
        elemento.pais
          .toString()
          .toLowerCase()
          .includes(terminoBusqueda.toLowerCase()) ||
        elemento.email
          .toString()
          .toLowerCase()
          .includes(terminoBusqueda.toLowerCase()) ||
        elemento.celular
          .toString()
          .toLowerCase()
          .includes(terminoBusqueda.toLowerCase()) ||
        elemento.direccion
          .toString()
          .toLowerCase()
          .includes(terminoBusqueda.toLowerCase()) ||
        elemento.institucion
          .toString()
          .toLowerCase()
          .includes(terminoBusqueda.toLowerCase())
      ) {
        return elemento;
      }
    });
    setDataP(resultadosBusqueda);
  };
  return (
    <div id="main_content">
      <div className="tra">
        <div className="tra title-form">
          <h2 className>Listado Patrocinadores</h2>
        </div>
        <div className="frm">
          <Link
            to={"https://bqef-bo.com/api/PDF/reporte_pdf_patrocinador.php"}
            target="_blank">
            <Button color="primary" size="lg">
              <FaIcons.FaFileDownload /> Reporte
            </Button>
          </Link>
        </div>
        <div className="frm containerInput">
          <Input
            className="form-control inputBuscar"
            size="lg"
            value={busqueda}
            placeholder="Búsqueda por Nombre, Email o Institución"
            onChange={handleChangeB}
          />
          <Button className="btn btn-success" size="lg">
            <FaIcons.FaSearch /> Buscar
          </Button>
          <br />
        </div>

        <Table className="frm" responsive="sm" id="tabl">
          <thead>
            <tr className="text-center tra title-form">
              <th>#</th>
              <th>Nombre Institución</th>
              <th>País</th>
              <th>Correo</th>
              <th>Dirección</th>
              <th>Celular</th>
              <th>Institución</th>
            </tr>
          </thead>
          <tbody>
            {dataP.map((item, p1) => (
              <tr className="text-center" key={item.id}>
                <td>{p1 + 1}</td>
                <td>{item.nombre}</td>
                <td>{item.pais}</td>
                <td>{item.email}</td>
                <td>{item.direccion}</td>
                <td>{item.celular}</td>
                <td>{item.institucion}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}

export default ListPat;
