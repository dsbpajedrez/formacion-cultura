import { useEffect } from "react";
import { Header } from "../../../components/Landing/Header/haeder.view";
import { BreadCrumb } from "../../../components/Landing/Breadcrumb/breadcrumb.view";
import { Banner } from "./components/Banner/Banner";
import { Information } from "./components/Information/Information";
import { Cards } from "../components/Cards/cards";
import { Buttonloadmore } from "../../../components/Landing/Buttonloadmore";
import { Footer } from "../../../components/Landing/Footer";
import { UseVerConvocatorias } from "../../../hooks/UseVerConvocatorias";
import { useLanding } from "../../../hooks/useLanding";
import { useParams } from "react-router-dom";

export const VerConvocatorias = () => {
  let { id } = useParams();
  const { convocatoria, getConvocatoriaId } = UseVerConvocatorias();
  const { principalState, getConvocatorias, getSiguientesConvocatorias, visibleButton } = useLanding();
  useEffect(() => {
    let mounted = true;
    if (mounted) {
      getConvocatoriaId(Number(id));
      getConvocatorias();
    }
    return () => {
      mounted = false;
    };
  }, [id]);

  const routes = [
    { icon: <></>, nombre: "Alcaldía de Medellín" },
    { icon: <></>, nombre: "Secretaría de Cultura Ciudadana" },
    { icon: <></>, nombre: "Convocatoria de Fomento y Estímulos para el Arte y la Cultura" },
    { icon: <></>, nombre: `${convocatoria.nombre_convocatoria}` },
  ];
  
  return (
    <>
      <Header />
      <BreadCrumb routes={routes} />
      <Banner convocatorias={convocatoria} />
      <Information convocatorias={convocatoria} />
      <div className="container-fluid2">
        <div className="justify-content-center">
          <div className="container-titles-information-component">
            <div className="container-title-left-landing font-family-Montserrat-Regular font-size-24px font-color-FF8900">
              <span className="font-family-Montserrat-Bold">Convocatorias </span>
              Relacionadas
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid2">
        <div className="row mt-4 mb-4 g-3">
          {principalState.convocatoriasslice.sort((a: any, b: any) => b.idconvocatorias - a.idconvocatorias).map((data: any, index: number) => (
            <div key={`contenedor_${index}`} className="col-12 col-md-4">
              <Cards key={index} convocatorias={data} />
            </div>
          ))}
        </div>
      </div>
      {visibleButton &&
        <Buttonloadmore doFunction={() => getSiguientesConvocatorias()} />
      }
      <Footer />
    </>
  );
};
