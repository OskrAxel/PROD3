import React, { useState, useEffect, useLocation, Route, Routes } from "react";
import {
  Button,
  Label,
  FormGroup,
  Input,
  Form,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "reactstrap";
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
import RegPost from "./Pages/Postulantes/RegPost";
import Becario from "./Pages/Bec/Index";
import Horarios1 from "./Pages/Bec/Horarios/Horarios1";
import Horarios2 from "./Pages/Bec/Horarios/Horarios2";
import Horarios3 from "./Pages/Bec/Horarios/Horarios3";
import Horarios4 from "./Pages/Bec/Horarios/Horarios4";
import Horarios5 from "./Pages/Bec/Horarios/Horarios5";
import Horarios6 from "./Pages/Bec/Horarios/Horarios6";
import Horarios7 from "./Pages/Bec/Horarios/Horarios7";
import Horarios8 from "./Pages/Bec/Horarios/Horarios8";
import Horarios9 from "./Pages/Bec/Horarios/Horarios9";
import Horarios10 from "./Pages/Bec/Horarios/Horarios10";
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
import Nota1 from "./Pages/Bec/Notas/Nota1";
import Nota2 from "./Pages/Bec/Notas/Nota2";
import Nota3 from "./Pages/Bec/Notas/Nota3";
import Nota4 from "./Pages/Bec/Notas/Nota4";
import Nota5 from "./Pages/Bec/Notas/Nota5";
import Nota6 from "./Pages/Bec/Notas/Nota6";
import Nota7 from "./Pages/Bec/Notas/Nota7";
import Nota8 from "./Pages/Bec/Notas/Nota8";
import Nota9 from "./Pages/Bec/Notas/Nota9";
import Nota10 from "./Pages/Bec/Notas/Nota10";

function App() {
  const location = useLocation(); // Hook para obtener la ubicación actual
  const [modalInsertar, setModalInsertar] = useState(false);
  // Función para encriptar la URL
  const encryptUrl = (url) => {
    return btoa(url); // Encriptar la URL usando Base64
  };

  // Manejar el clic en el enlace
  const handleRegisterClick = () => {
    const url = "/registro";
    const encryptedUrl = encryptUrl(url);
    window.open(atob(encryptedUrl), "_blank"); // Abrir la URL en una nueva pestaña
  };
  ///
  const abrirCerrarModalInsertar = () => {
    if (!modalInsertar) setModalInsertar(!modalInsertar);
  };

  return (
    <div className="flex">
      <div className="content w-100">
        {/* Mostrar el botón solo en la página inicial */}
        {location.pathname === "/" && (
          <div>
            <Button
              className="btn btn-warning mt-2 ms-2"
              onClick={handleRegisterClick}
            >
              Postulación
            </Button>
            <Button
              color="success"
              size="lg"
              onClick={() => abrirCerrarModalInsertar()}
            >
              <FaIcons.FaPlus /> Añadir
            </Button>
          </div>
        )}

        <Routes>
          {/* Ruta para el login */}
          <Route index exact path="/" element={<LoginBec />} />
          {/* Ruta para el componente RegPost */}
          <Route path="/registro" element={<RegPost />} />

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
            <Route
              path="horarios1"
              element={<Protected Component={Horarios1} />}
            />
            <Route
              path="horarios2"
              element={<Protected Component={Horarios2} />}
            />
            <Route
              path="horarios3"
              element={<Protected Component={Horarios3} />}
            />
            <Route
              path="horarios4"
              element={<Protected Component={Horarios4} />}
            />
            <Route
              path="horarios5"
              element={<Protected Component={Horarios5} />}
            />
            <Route
              path="horarios6"
              element={<Protected Component={Horarios6} />}
            />
            <Route
              path="horarios7"
              element={<Protected Component={Horarios7} />}
            />
            <Route
              path="horarios8"
              element={<Protected Component={Horarios8} />}
            />
            <Route
              path="horarios9"
              element={<Protected Component={Horarios9} />}
            />
            <Route
              path="horarios10"
              element={<Protected Component={Horarios10} />}
            />
            <Route path="regcomp" element={<Protected Component={RegComp} />} />
            <Route path="nota1" element={<Protected Component={Nota1} />} />
            <Route path="nota2" element={<Protected Component={Nota2} />} />
            <Route path="nota3" element={<Protected Component={Nota3} />} />
            <Route path="nota4" element={<Protected Component={Nota4} />} />
            <Route path="nota5" element={<Protected Component={Nota5} />} />
            <Route path="nota6" element={<Protected Component={Nota6} />} />
            <Route path="nota7" element={<Protected Component={Nota7} />} />
            <Route path="nota8" element={<Protected Component={Nota8} />} />
            <Route path="nota9" element={<Protected Component={Nota9} />} />
            <Route path="nota10" element={<Protected Component={Nota10} />} />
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
        {/* Modal añadir usuario */}
        <Modal isOpen={modalInsertar} toggle={abrirCerrarModalInsertar}>
          <ModalHeader className="header_mo">Insertar Usuario</ModalHeader>
          <ModalBody>
            <Form>
              <FormGroup>
                <Label>Nombres: </Label>
                <Input type="text" className="form-control" name="nombre" />
              </FormGroup>
            </Form>
          </ModalBody>
          <ModalFooter>
            <Button color="success" size="lg">
              Guardar
            </Button>
            <Button
              color="danger"
              size="lg"
              onClick={() => abrirCerrarModalInsertar()}
            >
              Cancelar
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
}

export default App;
