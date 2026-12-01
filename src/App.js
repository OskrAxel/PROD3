import { Routes, Route, useLocation } from "react-router-dom";
import React, { useState } from "react";
import { Button } from "reactstrap";
import * as FaIcons from "react-icons/fa";
import ListUser from "./Pages/Admin/Crud";
import AdmSis from "./Pages/Admin/Crud_Admsis";
import Administrador from "./Pages/Admin/dashboard";
import ListUserAdm from "./Pages/Admin/Crud-Adm";
import ListUserGrad from "./Pages/Admin/Crud-Grad";
import ListUserPost from "./Pages/Admin/Crud-Post";
import Informe2 from "./Pages/Admin/informe2";
import CargaDocA from "./Pages/Admin/CargaDocA";
import GestionUsuarios from "./Pages/Admin/GestionUsuarios";
import Protected from "./utils/Protected";
import LoginBec from "./utils/loginBec";
import Becario from "./Pages/Bec/Index";
import Hora from "./Pages/Bec/Hora";
import NavbarBec from "./components/Navbarbec/NavbarBec";
import NavbarAdm from "./components/Navbaradm/NavbarAdm";
import NavbarPer from "./components/Navbarper/NavbarPer";
import RegComp from "./Pages/Bec/RegComp";
import ListBe from "./Pages/Per/Bec";
import Evalua from "./Pages/Per/Evalua";
import CargaDoc from "./Pages/Per/CargaDoc";
import Analisis from "./Pages/Per/Analisis";
import Personal from "./Pages/Per/Index";
import RegPer from "./Pages/Per/RegPer";
// import ModalRegPost from "./Pages/Postulantes/ModalRegPost";
import ModalRequisito from "./Pages/Postulantes/ModalRequisito";

function App() {
  const location = useLocation(); // Hook para obtener la ubicación actual
  ////
  // const [modalOpen, setModalOpen] = useState(false);

  // const toggleModal = () => setModalOpen(!modalOpen);

  // const handleRegisterClick = () => {
  //   toggleModal(); // Abre el modal
  // };
  // ////
  const [modalOpenReq, setModalOpenReq] = useState(false);

  const toggleModalReq = () => setModalOpenReq(!modalOpenReq);

  const handleRegisterClickReq = () => {
    toggleModalReq(); // Abre el modal
  };
  return (
    <div className="flex">
      <div className="content w-100">
        {/* Mostrar el botón solo en la página inicial */}
        {location.pathname === "/" && (
          <div>
            {/* Botón para abrir el modal */}
            {/* <Button
              color="warning"
              className="mt-2 ms-2"
              onClick={handleRegisterClick}
            >
              <FaIcons.FaPlus /> Postulación
            </Button> */}
            <Button
              color="primary"
              className="mt-2 ms-2"
              onClick={handleRegisterClickReq}
            >
              <FaIcons.FaRegFilePdf /> Requisitos
            </Button>
          </div>
        )}
        {/* Modal con el formulario de postulación */}
        {/* <ModalRegPost isOpen={modalOpen} toggle={toggleModal} /> */}
        <ModalRequisito isOpen={modalOpenReq} toggle={toggleModalReq} />
        <Routes>
          {/* Ruta para el login */}
          <Route index exact path="/" element={<LoginBec />} />

          <Route path="/Administrador" element={<NavbarAdm />}>
            <Route
              path="Administrador"
              element={<Protected Component={Administrador} />}
            />
            <Route
              path="usuarios"
              element={<Protected Component={ListUser} />}
            />
            <Route
              path="usuarios-adm"
              element={<Protected Component={ListUserAdm} />}
            />
            <Route
              path="usuarios-grad"
              element={<Protected Component={ListUserGrad} />}
            />
            <Route
              path="Administrador-Sistema"
              element={<Protected Component={AdmSis} />}
            />
            <Route
              path="postulantes"
              element={<Protected Component={ListUserPost} />}
            />
            <Route
              path="informe2"
              element={<Protected Component={Informe2} />}
            />
            <Route
              path="cargara"
              element={<Protected Component={CargaDocA} />}
            />
            <Route
              path="gestion"
              element={<Protected Component={GestionUsuarios} />}
            />
            {/* Otras rutas */}
            <Route path="*" element={<h1>Page not found</h1>} />
          </Route>

          <Route path="/Becario" element={<NavbarBec />}>
            <Route path="Becario" element={<Protected Component={Becario} />} />
            <Route path="hora" element={<Protected Component={Hora} />} />
            <Route path="regcomp" element={<Protected Component={RegComp} />} />
            {/* Otras rutas */}
            <Route path="*" element={<h1>Page not found</h1>} />
          </Route>

          <Route path="/Personal" element={<NavbarPer />}>
            <Route
              path="Personal"
              element={<Protected Component={Personal} />}
            />
            <Route path="becarios" element={<Protected Component={ListBe} />} />
            <Route path="evaluar" element={<Protected Component={Evalua} />} />
            <Route path="cargar" element={<Protected Component={CargaDoc} />} />
            <Route
              path="analisis"
              element={<Protected Component={Analisis} />}
            />
            <Route path="regper" element={<Protected Component={RegPer} />} />
            {/* Otras rutas */}
            <Route path="*" element={<h1>Page not found</h1>} />
          </Route>

          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
