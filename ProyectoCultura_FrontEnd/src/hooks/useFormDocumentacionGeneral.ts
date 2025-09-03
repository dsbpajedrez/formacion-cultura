import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { DocumentosGeneralesModels, DocumentosGeneralesModel, initialValuesDocumentosGenerales } from "../models/DocumentosModel/documentosGenerales.model";
import { edicionConvocatoria, idConvocatorias } from "../redux/actions/convocatoriaAction";
import DocumentosGeneralesService from "../api/Documentos/api-documentosGenerales";
import { RootState } from "../redux/reducers";
import DocumentosService from "../api/Documentos/api-documentos";
import { useEncrypt } from "./useEncrypt";

export const useFormDocumentacionGeneral = () => {
  const [principalState, setPrincipalState] = useState(initialValuesDocumentosGenerales );

  const { editarConvocatoria } = useSelector((state: RootState) => state.edicion);
  // const { idConvocatoria } = useSelector((state: RootState) => state.convocatoria);
  const { decrypt } = useEncrypt();
  const  idConvocatoria  = decrypt(localStorage.getItem("id_convocatoria"));

  const dispatch = useDispatch();

  const cargarDocumentosGenerales = async () => {
    const { documentos_generales } = await DocumentosGeneralesService.getDocumentosGenerales(idConvocatoria);
    if (documentos_generales === null) return;
    return setPrincipalState({ ...principalState, documentacion: documentos_generales });
  };


  const agregarFila = (values : any) => {
  
    let array: any = [];

    if (!principalState.editar) {
      array = [
        ...principalState.documentacion,
        {
          index: principalState.documentacion.length,
          nombre: values.nombre,
          tipo_documento: values.tipo_documento,
          url_documento: principalState.url_documento,
          descripcion: values.descripcion,
          activo: 1,
        },
      ];
      
      return setPrincipalState({
        ...principalState,
        tipo_documento: "",
        nombre: "",
        descripcion: "",
        documentacion: array,
        filename: "",
        url_documento: "",
        editar: false,
      });
    }

    let documentacionJSON = JSON.parse(JSON.stringify(principalState.documentacion));
    documentacionJSON[principalState.index].nombre = principalState.nombre
    documentacionJSON[principalState.index].tipo_documento = principalState.tipo_documento;
    documentacionJSON[principalState.index].url_documento = principalState.url_documento;
    documentacionJSON[principalState.index].descripcion = principalState.descripcion;
    documentacionJSON[principalState.index].activo = principalState.activo;

    return setPrincipalState({
      ...principalState,
      nombre: "",
      tipo_documento: "",
      descripcion: "",
      documentacion: documentacionJSON,
      filename: "",
      url_documento: "",
      editar: false,
    });
  };

  const editardocumentacion = (data: any) => {

    return setPrincipalState({
      ...principalState,
      index: data.index,
      nombre: data.nombre,
      descripcion: data.descripcion,
      tipo_documento: data.tipo_documento,
      url_documento: data.url_documento,
      filename: data.url_documento,
      editar: true,
    });
  };

  const verDocumentacion = async (documento: any) => {
    //console.log(documento)

    const { data } = await DocumentosGeneralesService.getArchivo(documento.url_documento);

    if (data) {
      let mimetype;
      let tipo = documento.url_documento.split(".");
      var file, fileURL;
      switch (tipo[1]) {
        case "pdf":
          mimetype = "application/pdf";
          file = new Blob([data], {
            type: mimetype,
          });
          fileURL = URL.createObjectURL(file);
          break;
        case "docx":
          mimetype = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
          file = new Blob([data], {
            type: mimetype,
          });
          fileURL = URL.createObjectURL(file);
          break;
        case "xlsx":
          mimetype = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
          file = new Blob([data], {
            type: mimetype,
          });
          fileURL = URL.createObjectURL(file);
          break;
        case "ppt":
          mimetype = "application/vnd.ms-powerpoint";
          file = new Blob([data], {
            type: mimetype,
          });
          fileURL = URL.createObjectURL(file);
          break;
        default:
          mimetype = "application/pdf";
          file = new Blob([data], {
            type: mimetype,
          });
          fileURL = URL.createObjectURL(file);
          break;
      }

      //console.log(principalState.openModalViewer, 'cvxdc')

      return setPrincipalState({
        ...principalState,
        pdf: fileURL,
        namepdf: data.url_documento,
        openModalViewer: !principalState.openModalViewer,
      });
    }

  };

  const eliminarDocumentacion = async (data: any) => {
    let array = [];
    let copy = principalState.documentacion.map((data) => data);
    array = copy.filter((doc: any) => doc.index !== data.index);
    return setPrincipalState({ ...principalState, documentacion: array });
  };

  const guardarArchivo = async (e: any) => {

    if (e.target.files.length > 0) {
      let file = e.target.files[0];
      const formData = new FormData();
      formData.append("archivo", file);

      //console.log(formData)

      const data = await DocumentosService.guardarArchivo(formData);

      return setPrincipalState({
        ...principalState,
        url_documento: data.data,
        file: e.target.files[0],
        filename: e.target.files[0].name,
        tipo_documento_file: e.target.files[0].type,
      });
    }
  };

  const backComponente = () => {
    dispatch(edicionConvocatoria(true));
    dispatch(idConvocatorias(idConvocatoria));
    // return history.push("/Administrador/documentos");
  };


  const handelAsociarDocumentosTecnicos = async () => {
    if (principalState.documentacion.length === 0) {
      return console.error("NO HAY NINGUN DOCUMENTO ASOCIADO");
    }

    await DocumentosGeneralesService.postDocumentosTecnicos(idConvocatoria, principalState.documentacion);

    // await ObjNotificaciones.MSG_SUCCESS("success", "Se Han asociado los documentos correctamente");
    // history.push("/Administrador/documentacionConvocatoria");
  };

  return {
    cargarDocumentosGenerales,
    agregarFila,
    editardocumentacion,
    verDocumentacion,
    eliminarDocumentacion,
    guardarArchivo,
    backComponente,
    handelAsociarDocumentosTecnicos,
    principalState,
    setPrincipalState
  }
};

