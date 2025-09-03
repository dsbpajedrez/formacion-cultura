import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Landing } from "./screens/Landing/landing.view";
import { ErrorRoute } from "./screens/Error/error.view";
import { Login } from "./screens/Login/login.view";
import { Register } from "./screens/Register/register.view";
import { RecuperarContraseña } from "./screens/Usuario/RegistrarUsuario/RecuperarContraseña/recuperarcontraseña.view";
import { NuevaContraseña } from "./screens/Usuario/RegistrarUsuario/NuevaContraseña/nuevacontraseña.view";
import { AdminRoute } from "./routes/admin.route";
import { UserRoute } from "./routes/user.route";
import "./App.scss";
import { user_token } from "./redux/actions/userAction";
import { id_Participante } from "./redux/actions/participantesAction";
import getStorageUser from "./middlewares/GetStorageUser"
import { VerConvocatoriasTwo } from "./screens/Landing/VerConvocatorias/VerConvocatoriasTwo";

const App = () => {
  const dispatch = useDispatch();
  
  const getUser = async () => {
    try {
      const user = getStorageUser();
      dispatch(user_token(user));
      dispatch(id_Participante(parseInt(user?.documento)));
    } catch (error) {
      console.log(error);
    }
  }

  const clearCacheData = () => {
    caches.keys().then((names) => {
      names.forEach((name) => {
        caches.delete(name);
      });
    });
  };

  useEffect(() => {
    (async () => {
      clearCacheData();
      const token = localStorage.getItem('token')

      if (token) {
        getUser();
      }
    })();
  }, [])


  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login/:screen" element={<Login />} />
        <Route path="/login/:screen/:id" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/recuperar" element={<RecuperarContraseña />} />
        <Route path="/cambiarcontrasena" element={<NuevaContraseña />} />
        <Route path="/verconvocatoria/:id" element={<VerConvocatoriasTwo />} />
        <Route path="/administrador/*" element={<AdminRoute />} />
        <Route path="/usuario/*" element={<UserRoute />} />
        <Route path="/*" element={<ErrorRoute />} />
      </Routes>
    </>
  );
};

export default App;
