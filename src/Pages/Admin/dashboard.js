import React, { useState, useEffect } from "react";
import "../Bec/bec.scss";
import {
  Button,
  Card,
  CardBody,
  CardTitle,
  CardText,
  CardSubtitle,
  CardGroup,
  Row,
  Col,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Table,
} from "reactstrap";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import axios from "axios";
import * as FaIcons from "react-icons/fa";
import { Link } from "react-router-dom";
//

const Administrador = () => {
  ////GET BECARIOS AÑOS
  const [anio, setAnio] = useState([]);
  const [anioB, setAnioB] = useState([]);

  const peticionGet1bec = async () => {
    var f = new FormData();
    f.append("METHOD", "1BEC");
    await axios
      .post("https://bqef-bo.com/api/adm/dashboard/", f)
      .then((response) => {
        //console.log(response.data);
        var respuesta = response.data;
        var auxAnio = [],
          auxAnioB = [];
        respuesta.map((elemento) => {
          auxAnio.push(elemento.anio);
          auxAnioB.push(elemento.Incritos);
        });
        setAnio(auxAnio);
        setAnioB(auxAnioB);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  ////GET BECARIOS CIUDADES
  const [ciudad, setCiudad] = useState([]);
  const [region, setRegion] = useState([]);

  const peticionGetbecC = async () => {
    var f = new FormData();
    f.append("METHOD", "CIUBEC");
    await axios
      .post("https://bqef-bo.com/api/adm/dashboard/", f)
      .then((response) => {
        //console.log(response.data);
        var respuesta = response.data;
        var auxCiu = [],
          auxReg = [];
        respuesta.map((elemento) => {
          auxCiu.push(elemento.ciudad);
          auxReg.push(elemento.region);
        });
        setCiudad(auxCiu);
        setRegion(auxReg);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  ////GET BECARIOS
  const [dataB, setDataB] = useState([]);

  const peticionGetB = async () => {
    var f = new FormData();
    f.append("METHOD", "BEC");
    await axios
      .post("https://bqef-bo.com/api/adm/dashboard/", f)
      .then((response) => {
        //console.log(response.data);
        setDataB(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  ////GET PERSONAL
  const [dataP, setDataP] = useState([]);
  const peticionGetP = async () => {
    var f = new FormData();
    f.append("METHOD", "PER");
    await axios
      .post("https://bqef-bo.com/api/adm/dashboard/", f)
      .then((response) => {
        //console.log(response.data);
        setDataP(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const [dataF, setDataF] = useState([]);
  const [dataFI, setDataFI] = useState([]);
  const [dataL, setDataL] = useState({});
  // const [dataAdm, setDataAdm] = useState({});
  useEffect(() => {
    const peticionGetFI = async () => {
      try {
        const response = await axios.get(
          "https://bqef-bo.com/api/adm/dash.php?METHOD=FINF"
        );
        console.log(response.data); // Imprime la respuesta en la consola
        setDataFI(response.data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };

    ////
    const peticionGetF = async () => {
      try {
        const response = await axios.get(
          "https://bqef-bo.com/api/adm/dash.php?METHOD=FEC"
        );
        console.log(response.data); // Imprime la respuesta en la consola
        setDataF(response.data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };

    ////
    const peticionGetLog = async () => {
      try {
        const response = await axios.get(
          "https://bqef-bo.com/api/adm/dash.php?METHOD=LOG"
        );
        console.log(response.data); // Imprime la respuesta en la consola
        setDataL(response.data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };
    peticionGetFI();
    peticionGetF();
    peticionGetLog();
  }, []);
  ////GET INFORMES
  const [dataI, setDataI] = useState([]);

  const peticionGetI = async () => {
    var f = new FormData();
    f.append("METHOD", "INF");
    await axios
      .post("https://bqef-bo.com/api/adm/dashboard/", f)
      .then((response) => {
        //console.log(response.data);
        setDataI(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    peticionGet1bec();
    peticionGetbecC();
    peticionGetB();
    peticionGetP();
    // peticionGetF();
    peticionGetI();
    // peticionGetFI();
    // peticionGetLog();
  }, []);
  ////GRAFICO BARRAS
  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    ArcElement,
    Tooltip,
    Legend
  );
  const data = {
    labels: anio,
    datasets: [
      {
        label: "Inscritos",
        backgroundColor: "rgba(49, 51, 124, 0.7)",
        borderColor: "rgb(49, 51, 124)",
        borderWidth: 3,
        hoverBackgroundColor: "rgba(49, 51, 124, 0.8)",
        hoverBorderColor: "rgba(49, 51, 124)",
        data: anioB,
      },
    ],
  };
  const opciones = {
    maintainAspectRatio: false,
    responsive: true,
    ticks: {
      font: {
        size: 15,
        weight: "bold",
      },
    },
    plugins: {
      legend: {
        labels: {
          font: {
            size: 15,
            weight: "bold",
          },
        },
      },
    },
  };
  /////GRAFICO PIE
  const dataPie = {
    labels: ciudad,
    datasets: [
      {
        label: "# miembros",
        data: region,
        backgroundColor: [
          "rgba(217, 83, 79, 0.6)",
          "rgba(10, 49, 67, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
          "rgba(255, 159, 64, 0.6)",
        ],
        borderColor: [
          "rgba(217, 83, 79, 0.8)",
          "rgba(10, 49, 67, 0.8)",
          "rgba(255, 206, 86, 0.8)",
          "rgba(75, 192, 192, 0.8)",
          "rgba(153, 102, 255, 0.8)",
          "rgba(255, 159, 64, 0.8)",
        ],
        hoverBackgroundColor: [
          "rgba(217, 83, 79, 0.9)",
          "rgba(10, 49, 67, 0.9)",
          "rgba(255, 206, 86, 0.9)",
          "rgba(75, 192, 192, 0.9)",
          "rgba(153, 102, 255, 0.9)",
          "rgba(255, 159, 64, 0.9)",
        ],
        hoverBorderColor: [
          "rgba(217, 83, 79)",
          "rgba(10, 49, 67)",
          "rgba(255, 206, 86)",
          "rgba(75, 192, 192)",
          "rgba(153, 102, 255)",
          "rgba(255, 159, 64)",
        ],
        borderWidth: 3,
      },
    ],
  };
  const opcionesPie = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        labels: {
          font: {
            size: 15,
            weight: "bold",
          },
        },
      },
    },
  };
  var cont = 1;
  var num = 0;
  /////dataFI
  const [modalVer, setModalVer] = useState(false);
  const abrirCerrarModalVer = () => {
    setModalVer(!modalVer);
  };
  ////
  const closeBtn = (
    <Button className="close" onClick={() => abrirCerrarModalVer()}>
      &times;
    </Button>
  );
  ////Modal REPORTE INFORMES
  const [modalEliminar, setModalEliminar] = useState(false);
  const abrirCerrarModalEliminar = () => {
    setModalEliminar(!modalEliminar);
  };
  return (
    <div id="main">
      <div className="tral">
        <CardGroup>
          <Card
            color=""
            style={{
              color: "black",
              width: "18rem",
            }}>
            <div className="row g-0">
              <CardBody className="col-md-4">
                <CardTitle tag="h5">Cuentas</CardTitle>
                <CardSubtitle className="mb-2 text-muted" tag="h6">
                  Becarios
                </CardSubtitle>
                <CardText>
                  {dataB.map((item) => (
                    <b key={item.id} style={{ color: "rgb(33 33 185)" }}>
                      {item.CBec}
                    </b>
                  ))}
                </CardText>
                <Button className="btn-success" href="./usuarios">
                  Ver
                </Button>
              </CardBody>
              <CardBody
                className="col-md-8"
                style={{
                  width: "70px",
                  backgroundColor: "rgba(217, 83, 79, 0.7)",
                  alignItems: "center",
                  display: "flex",
                  justifyContent: "center",
                  fontSize: "8rem",
                  boxSizing: "border-box",
                }}>
                <FaIcons.FaUserGraduate />
              </CardBody>
            </div>
          </Card>

          <Card
            color=""
            style={{
              color: "black",
              width: "18rem",
            }}>
            <div className="row g-0">
              <CardBody className="col-md-4">
                <CardTitle tag="h5">Cuentas</CardTitle>
                <CardSubtitle className="mb-2 text-muted" tag="h6">
                  Personal
                </CardSubtitle>
                <CardText>
                  {dataP.map((item) => (
                    <b key={item.id} style={{ color: "rgb(33 33 185)" }}>
                      {item.CPer}
                    </b>
                  ))}
                </CardText>
                <Button className="btn-success" href="./personal">
                  Ver
                </Button>
              </CardBody>
              <CardBody
                className="col-md-8"
                style={{
                  width: "70px",
                  backgroundColor: "rgba(217, 83, 79, 0.7)",
                  alignItems: "center",
                  display: "flex",
                  justifyContent: "center",
                  fontSize: "8rem",
                  boxSizing: "border-box",
                }}>
                <FaIcons.FaUserTie />
              </CardBody>
            </div>
          </Card>
          <Card
            color=""
            style={{
              color: "black",
              width: "18rem",
            }}>
            <div className="row g-0">
              <CardBody className="col-md-4">
                <CardTitle tag="h5">Informes</CardTitle>
                <CardSubtitle className="mb-2 text-muted" tag="h6">
                  Entregados
                </CardSubtitle>
                <CardText>
                  {dataI.map((item) => (
                    <b key={item.id_doc} style={{ color: "rgb(33 33 185)" }}>
                      {item.CInf}
                    </b>
                  ))}
                </CardText>
                <Button className="btn-success" href="./informe2">
                  Ver
                </Button>
              </CardBody>
              <CardBody
                className="col-md-8"
                style={{
                  width: "70px",
                  backgroundColor: "rgba(217, 83, 79, 0.7)",
                  alignItems: "center",
                  display: "flex",
                  justifyContent: "center",
                  fontSize: "8rem",
                  boxSizing: "border-box",
                }}>
                <FaIcons.FaReadme />
              </CardBody>
            </div>
          </Card>
          <Card
            color=""
            style={{
              color: "black",
              width: "18rem",
            }}>
            <div className="row g-0">
              <CardBody className="col-md-4">
                <CardTitle tag="h5">Fecha Entrega</CardTitle>
                <CardSubtitle className="mb-2 text-muted" tag="h6">
                  Informes
                </CardSubtitle>
                <CardText>
                  {dataF.map((item) => (
                    <b key={item.id_fech} style={{ color: "rgb(33 33 185)" }}>
                      {item.fecha}
                    </b>
                  ))}
                </CardText>
                <Button disabled className="btn-success">
                  Ver
                </Button>
              </CardBody>
              <CardBody
                className="col-md-8"
                style={{
                  width: "70px",
                  backgroundColor: "rgba(217, 83, 79, 0.7)",
                  alignItems: "center",
                  display: "flex",
                  justifyContent: "center",
                  fontSize: "8rem",
                  boxSizing: "border-box",
                }}>
                <FaIcons.FaRegCalendarCheck />
              </CardBody>
            </div>
          </Card>
        </CardGroup>
        {/* // */}
        <Row>
          <Col sm="4">
            <Card body>
              <CardTitle tag="h5">Histórico de registros:</CardTitle>
              <CardText
                className="text-center"
                style={{ color: "rgb(33 33 185)" }}>
                <b>Becarios</b>
              </CardText>
              <div style={{ width: "100%", height: "400px" }}>
                <Bar data={data} options={opciones} />
              </div>
            </Card>
          </Col>
          <Col sm="4">
            <Card body>
              <CardTitle tag="h5">Registro según región:</CardTitle>
              <CardText
                className="text-center"
                style={{ color: "rgb(33 33 185)" }}>
                <b>Becarios</b>
              </CardText>
              <div style={{ width: "100%", height: "400px" }}>
                <Doughnut data={dataPie} options={opcionesPie} />
              </div>
            </Card>
          </Col>
          <Col sm="4">
            <Card body>
              <CardTitle tag="h5">Actividades recientes:</CardTitle>
              <div style={{ width: "100%", height: "450px" }}>
                <div className="table-responsive" style={{ height: "450px" }}>
                  <Table id="tabl" style={{ backgroundColor: "lightgray" }}>
                    <thead id="stahead">
                      <tr className="text-center">
                        <th>#</th>
                        <th>Usuario</th>
                        <th>Detalle</th>
                        <th>Fecha</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* {dataL.map((usr, nu) => (
                        <>
                          <tr className="text-center" key={usr.id_l}>
                            <td>{nu + 1}</td>
                            <td>{usr.detalle}</td>
                            <td>{usr.fechaA}</td>
                            <td>{usr.usr_mod}</td>
                          </tr>
                        </>
                      ))} */}
                    </tbody>
                  </Table>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
      <Button
        className="btn btn-danger btn-lg b-seg"
        style={{
          fontSize: 18,
          bottom: "14%",
          right: 0,
          position: "absolute",
          border: 0,
          borderRadius: 10,
        }}
        onClick={() => abrirCerrarModalEliminar()}>
        <FaIcons.FaExclamationCircle />
        &nbsp; INFORMES
      </Button>

      {/* Modal VER */}
      <Modal isOpen={modalVer} size="xl">
        <ModalHeader className="header_m" close={closeBtn}>
          Reporte Entrega Informes
        </ModalHeader>
        <ModalBody>
          <Card>
            <CardBody className="p-0">
              <Row className="justify-content-center">
                <object
                  data={"https://bqef-bo.com/api/PDF/reporte_pdf_Informes.php"}
                  type="application/pdf"
                  width="400"
                  height="600">
                  <div
                    style={{
                      position: "absolute",
                      width: "100%",
                      height: "100%",
                    }}></div>
                </object>
              </Row>
            </CardBody>
          </Card>
        </ModalBody>
      </Modal>

      {/* Modal VER REPORTE INFORMES*/}
      <Modal isOpen={modalEliminar} size="xl">
        <ModalHeader
          className="text-center"
          style={{ color: "white", background: "rgba(18, 80, 61, .85)" }}>
          Estado Informes
        </ModalHeader>
        <div id="subt">
          <Link
            to={"https://bqef-bo.com/api/PDF/reporte_pdf_Informes.php"}
            target="_blank">
            <Button color="primary" size="lg">
              <FaIcons.FaFileDownload /> Reporte
            </Button>
          </Link>
        </div>
        <ModalBody>
          <Table responsive="sm" id="tabl">
            <thead>
              <tr className="text-center tra title-form">
                <th>N°</th>
                <th>Usuario</th>
                <th>Nom.Doc</th>
                <th>Fecha E.</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {dataF.map((itemF) => (
                <>
                  <tr key={itemF.id_fech}></tr>
                  {dataFI.map((item, n1) => {
                    const fechaActual = new Date(itemF.fecha);
                    const fechaDocumento = new Date(item.f_cargado);
                    const fnull = new Date(0);

                    let estado = "";
                    let color = "";

                    if (
                      fechaDocumento.toISOString() === fechaActual.toISOString()
                    ) {
                      estado = "ENTREGADO";
                      color = "#2E8B57";
                    } else if (fechaDocumento > fechaActual) {
                      estado = "RETRASO";
                      color = "#CD5C5C";
                    } else if (
                      fechaDocumento.toISOString() === fnull.toISOString()
                    ) {
                      estado = "PENDIENTE";
                      color = "#db922e";
                    } else {
                      estado = "ENTREGADO";
                      color = "#2E8B57";
                    }

                    return (
                      <tr className="text-center" key={item.id_doc}>
                        <td>{n1 + 1}</td>
                        <td>{item.id_bec}</td>
                        <td>{item.nom_doc}</td>
                        <td>{item.f_cargado}</td>
                        <td
                          align="center"
                          style={{ color: "white", backgroundColor: color }}>
                          {estado}
                        </td>
                      </tr>
                    );
                  })}
                </>
              ))}
            </tbody>
          </Table>
        </ModalBody>
        <ModalFooter>
          <Button
            color="danger"
            size="lg"
            onClick={() => abrirCerrarModalEliminar()}>
            Cerrar
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default Administrador;
