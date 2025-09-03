export interface Login {
   user: string;
   doc_number?: string;
   password: string;
}

export interface User {
   id_tipo: string;
   idusuario: number;
   contraseña: string;
   nombres: string;
   apellidos: string;
   direccion: string;
   telefono: string;
   tipo_identificacion: string;
   fecha_creacion: string;
   fecha_actualizacion: string;
   email: string;
   permisos_idrol: number;
   permisos_permiso: string;
}