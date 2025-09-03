import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
// Images
import AlcaldiaMedIcon from "../../../assets/logo_mobile_header.png";
import EscudoAlcaldiaBlanco from "../../../assets/landing/logo3.png";
import { FaBars } from "react-icons/fa";
import { CgClose, CgSearch } from "react-icons/cg";
import { BsPersonPlus, BsPerson, BsPersonX } from "react-icons/bs";
import { Drawer } from "antd";
// styles
import "./headerMobile.scss";

interface IProps {
   className?: string;
}

export const HeaderMobile: React.FC<IProps> = (props: IProps) => {
   const navigate = useNavigate();
   const [drawerVisible, setDrawerVisible] = useState(false);
   const openDrawer = () => setDrawerVisible(true);
   const onClose = () => {
      setDrawerVisible(false);
   };
   const [isLogged, setisLogged] = useState<any>(false)

   useEffect(() => {
      const user = localStorage.getItem('user')
      if (user) {
         setisLogged(true)
      }
   }, [localStorage.token])
   return (

      <div className="nav_mobile">
         <div className="bus_nav_top2 grid_menumobile_" title="Menú">
            {
               drawerVisible ?
                  <CgClose onClick={onClose}></CgClose> :
                  <FaBars onClick={openDrawer}></FaBars>
            }
            <Drawer
               className="drawerAdjust"
               width={360}
               placement="left"
               onClose={onClose}
               visible={drawerVisible}
               footer={
                  <div className="zocalo_menu d-flex flex-row justify-content-between align-content-center align-items-center">
                     <div className="z_alcalmed d-flex">
                        <div className="iconosmed_">
                           <a href="https://www.medellin.gov.co/es">
                              <img src={EscudoAlcaldiaBlanco} className="img-fluid" style={{ maxHeight: "30px" }} />
                           </a>
                        </div>
                        <a href="https://www.medellin.gov.co/es">
                           <span className="namealcaldia">Alcaldía de Medellín</span>
                        </a>
                     </div>
                     <div className="z_govier d-flex">
                        <img width="2530" height="546" src="https://cdnwordpresstest-f0ekdgevcngegudb.z01.azurefd.net/es/wp-content/themes/theme_alcaldia/img/logo_gov.png" alt="" />
                     </div>
                  </div>
               }
            >  <div>
                  <div className="mobile_menu">
                     <div className="login_mobile">
                        {isLogged ? 
                        <div  onClick={() => {
                           localStorage.removeItem("token");
                           localStorage.removeItem("user");
                           localStorage.clear();
                           navigate("/")
                        }}
                        className="login collapsed" data-toggle="collapse" id="HIniciarS" aria-expanded="false">
                        <BsPersonX></BsPersonX>
                        <p><a>Cerrar Sesión</a></p>
                     </div>
                     :
                           <>
                              <div onClick={() => navigate("/login")} className="login collapsed" data-toggle="collapse" id="HIniciarS" aria-expanded="false">
                                 <BsPerson></BsPerson>
                                 <p><a >Iniciar Sesión</a></p>
                              </div>
                              <div onClick={() => navigate("/usuario/registrarUsuario")} className="registro" >
                                 <BsPersonPlus></BsPersonPlus>
                                 {/* <ion-icon name="person-add-outline" role="img" className="md hydrated" aria-label="person add outline"></ion-icon> */}
                                 <p><a id="HRegistrate">Regístrese</a></p>
                              </div>
                           </>
                        }

                     </div>
                     <div className="menu_categorias_">
                        <ul>
                           <div className="menu-menu-mobile-container">
                              <ul id="menu-menu-mobile" className="">
                                 <li id="menu-item-54581" className="menu-item menu-item-type-custom menu-item-object-custom titulo_ente_ menu-item-54580"><a onClick={() => navigate("/")}><b>Inicio</b></a></li>
                                 <li id="menu-item-54581" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-54581"><a href="https://www.medellin.gov.co/es/transparencia/">Transparencia</a></li>
                                 <li id="menu-item-54582" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-54582"><a href="https://www.medellin.gov.co/es/participa/">Participa</a></li>
                                 <li id="menu-item-54584" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-54584"><a href="https://www.medellin.gov.co/es/secretaria-de-gestion-humana/">Servicio a la Ciudadanía</a></li>
                                 <li id="menu-item-7100" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-7100"><a href="https://www.medellin.gov.co/es/sala-de-prensa/">Sala de prensa</a></li>
                                 <li id="menu-item-54585" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-54585"><a href="https://www.medellin.gov.co/es/pqrsd/">PQRSD</a></li>
                                 <li id="menu-item-54586" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-54586"><a href="https://www.medellin.gov.co/es/historia-y-simbolos-de-medellin/">Medellín</a></li>
                                 <li id="menu-item-75733" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-75733"><a href="https://www.medellin.gov.co/es/pago-de-impuestos-alcaldia-de-medellin/">Impuestos</a></li>
                                 <li id="menu-item-42197" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-42197"><a href="https://www.medellin.gov.co/es/tramites-y-servicios/">Trámites y Servicios de la ciudadanía</a></li>
                                 <li id="menu-item-54587" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-54587"><a href="https://www.medellin.gov.co/es/temas-de-ciudad/">Temas de Ciudad</a></li>
                                 <li id="menu-item-42196" className="menu-item menu-item-type-post_type menu-item-object-page menu-item-42196"><a href="https://www.medellin.gov.co/es/eventos/">Eventos</a></li>
                              </ul></div>
                           <li data-toggle="collapse" role="button" aria-expanded="false" aria-controls="togglesecretarias" className="linktoggle_menumob">
                              <a href="#">Secretarías y Dependencias</a>
                           </li>
                           <div className="" id="togglesecretarias">
                              <div className="menu-secretarias-menu-container">
                                 <ul id="menu-secretarias-menu-3" className="">
                                    <li className="titulo_ente_ menu-item menu-item-type-custom menu-item-object-custom menu-item-23361"><a><b>Secretarías</b></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-21915"><a href="https://www.medellin.gov.co/es/dagrd/">
                                       <span id="HDepAdmGRD" title="Departamento Administrativo de Gestión del Riesgo y Desastres">Departamento Administrativo de Gestión del Riesgo de Desastres</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-16038"><a href="https://www.medellin.gov.co/es/departamento-administrativo-de-planeacion/">
                                       <span id="HDepAdmP" title="Departamento Administrativo de Planeación">Departamento Administrativo de Planeación</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-31644"><a href="https://www.medellin.gov.co/es/secretaria-de-comunicaciones/">
                                       <span id="HSecComuni" title="Secretaría de Comunicaciones">Secretaría de Comunicaciones</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-8568"><a href="https://www.medellin.gov.co/es/secretaria-cultura-ciudadana/">
                                       <span id="HSecCC" title="Secretaría de Cultura Ciudadana">Secretaría de Cultura Ciudadana</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-15595"><a href="https://www.medellin.gov.co/es/secretaria-desarrollo-economico/">
                                       <span id="HSecDE" title="Secretaría de Desarrollo Económico">Secretaría de Desarrollo Económico</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-24492"><a href="https://www.medellin.gov.co/es/secretaria-de-educacion/">
                                       <span id="HSecEdu" title="Secretaría de Educación">Secretaría de Educación</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-22526"><a href="https://www.medellin.gov.co/es/secretaria-de-evaluacion-y-control/">
                                       <span id="HSecEvCo" title="Secretaría de Evaluación y Control">Secretaría de Evaluación y Control</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-11230"><a href="https://www.medellin.gov.co/es/secretaria-general/">
                                       <span id="HSecGen" title="Secretaría General">Secretaría General</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-15665"><a href="https://www.medellin.gov.co/es/secretaria-de-gestion-humana/">
                                       <span id="HSecGeHSC" title="Secretaría de Gestión Humana y Servicio a la Ciudadanía">Secretaría de Gestión Humana y Servicio a la Ciudadanía</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-23115"><a href="https://www.medellin.gov.co/es/secretaria-gestion-y-control-territorial/">Secretaría de Gestión y Control Territorial</a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-12580"><a href="https://www.medellin.gov.co/es/secretaria-de-gobierno/">
                                       <span id="HSecGoGG" title="Secretaría de Gobierno y Gestión del Gabinete">Secretaría de Gobierno y Gestión del Gabinete</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17720"><a href="https://www.medellin.gov.co/es/secretaria-de-hacienda/">
                                       <span id="HSecHa" title="Secretaría de Hacienda">Secretaría de Hacienda</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-22080"><a href="https://www.medellin.gov.co/es/secretaria-de-inclusion/">
                                       <span id="HSecInSoFaDeHu">Secretaría de Inclusión Social, Familia y Derechos Humanos</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-12270"><a href="https://www.medellin.gov.co/es/secretaria-infraestructura-fisica/">
                                       <span id="HSecInfFi" title="Secretaría de Infraestructura Física">Secretaría de Infraestructura Física</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-31643"><a href="https://www.medellin.gov.co/es/secretaria-de-innovacion-digital/">Secretaría de Innovación Digital</a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-12853"><a href="https://www.medellin.gov.co/es/secretaria-juventud/">
                                       <span id="HSecJuv" title="Secretaría de La Juventud">Secretaría de La Juventud</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-19919"><a href="https://www.medellin.gov.co/es/secretaria-de-la-no-violencia/">
                                       <span id="HSecNoViolencia" title="Secretaría de la No-Violencia">Secretaría de la No-Violencia</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-14813"><a href="https://www.medellin.gov.co/es/secretaria-mujeres/">
                                       <span id="HSecMuje" title="Secretaría de las Mujeres">Secretaría de las Mujeres</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-17342"><a href="https://www.medellin.gov.co/es/secretaria-medio-ambiente/">
                                       <span id="HSecMedAmb" title="Secretaría de Medio Ambiente">Secretaría de Medio Ambiente</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-21013"><a href="https://www.medellin.gov.co/es/secretaria-de-movilidad/">
                                       <span id="HSecMov" title="Secretaría de Movilidad">Secretaría de Movilidad</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-14948"><a href="https://www.medellin.gov.co/es/secretaria-participacion-ciudadana/">
                                       <span id="HSecPartCiu" title="Secretaría de Participación Ciudadana">Secretaría de Participación Ciudadana</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-12975"><a href="https://www.medellin.gov.co/es/secretaria-privada/">
                                       <span id="HSecPriv" title="Secretaría Privada">Secretaría Privada</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18587"><a href="https://www.medellin.gov.co/es/secretaria-de-salud/">
                                       <span id="HSecSalud" title="Secretaría de Salud">Secretaría de Salud</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-20782"><a href="https://www.medellin.gov.co/es/secretaria-seguridad/">
                                       <span id="HSecSegConv" title="Secretaría de Seguridad y Convivencia">Secretaría de Seguridad y Convivencia</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-13211"><a href="https://www.medellin.gov.co/es/secretaria-suministros-y-servicios/">
                                       <span id="HSecSumServ" title="Secretaría de Suministros y Servicios">Secretaría de Suministros y Servicios</span></a></li>
                                    <li className="titulo_ente_ menu-item menu-item-type-custom menu-item-object-custom menu-item-23360"><a><b>Gerencias</b></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-14968"><a href="https://www.medellin.gov.co/es/gerencia-del-centro/">
                                       <span id="HGerCentro" title="Gerencia del Centro">Gerencia del Centro</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-18597"><a href="https://www.medellin.gov.co/es/corregimientos/">
                                       <span id="HGerCorreg" title="Gerencia de Corregimientos">Gerencia de Corregimientos</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-23035"><a href="https://www.medellin.gov.co/es/diversidades-sexualidades-e-identidad-de-genero/">
                                       <span id="HGerDivSexIdeGe" title="Gerencia de Diversidades Sexuales e Identidad de Género">Gerencia de Diversidades Sexuales e Identidad de Género</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-22957"><a href="https://www.medellin.gov.co/es/gerencia-etnica/">
                                       <span id="HGerEtnica" title="Gerencia Étnica">Gerencia Étnica</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-13107"><a href="https://www.medellin.gov.co/es/gerencia-de-proyectos-estrategicos/">
                                       <span id="HGerProyEstra" title="Gerencia de Proyectos Estratégicos">Gerencia de Proyectos Estratégicos</span></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-19380"><a href="https://www.medellin.gov.co/es/unidad-administrativa-especial-buen-comienzo/">
                                       <span id="HUnidadAdmEspBuenCom" title="Unidad Administrativa Especial de Buen Comienzo">Unidad Administrativa Especial de Buen Comienzo</span></a></li>
                                    <li className="titulo_ente_ menu-item menu-item-type-custom menu-item-object-custom menu-item-23359"><a><b>Despachos</b></a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-50199"><a href="https://www.medellin.gov.co/es/nuestro-alcalde/">Despacho del Alcalde</a></li>
                                    <li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-49972"><a href="https://www.medellin.gov.co/es/despacho-de-la-gestora-social/">Despacho de la Gestora Social</a></li>
                                 </ul>
                              </div>
                           </div>
                        </ul>
                     </div>
                  </div>
               </div>

            </Drawer>
         </div>
         <div className="logo_flex">
            <div className="logo_alcaldia_22 colormobil">
               <a href="https://www.medellin.gov.co/es/">
                  <img className="img_logo_mobile" src={AlcaldiaMedIcon} />
               </a>
            </div>
         </div>
         <div className="bus_nav_top" data-toggle="modal" data-target="#exampleModal" title="Buscador">
            <a id="HBuscador" href="https://www.medellin.gov.co/es/?s=" data-toggle="modal" data-target="#exampleModal" title=" Busca, explora y encuentra todo lo que la Alcaldía tiene para ti">
               <CgSearch color="white"></CgSearch>
            </a>
         </div>

      </div>


   );
};
