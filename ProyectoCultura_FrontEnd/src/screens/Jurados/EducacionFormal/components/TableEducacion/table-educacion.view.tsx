import { Col, Row, Table } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import React, {useContext, useState} from 'react'
import { ModalEdit } from './modal-view';
import { useEducacionFormal } from '../../../../../hooks/useEducacionFormal';
import moment from 'moment';
import {TemplateContext} from "../../../../../utils/template_context";

type TableEducacionProps = {
    eduacionesFormales: any,
    setEduacionesFormales: any
}
export const TableEducacion = ({ eduacionesFormales, setEduacionesFormales }: TableEducacionProps) => {
    const context = useContext(TemplateContext);
    const columns: any = [
        {
            title: 'No.',
            key: 'operation',
            fixed: context.device === "lg"? "right": false,
            width: 100,
            render: (datos: any, idx: any, index: any) => <p>{index + 1}</p>,
        },
        {
            title: 'Título',
            width: 100,
            dataIndex: 'titulo',
            key: 'titulo',
             fixed: context.device === "md"? "left": false,
        },
        {
            title: 'Nivel de educación',
            width: 100,
            dataIndex: 'nivel_educacion',
            key: 'nivel_educacion',
        },
        {
            title: 'Institucion educativa',
            width: 100,
            dataIndex: 'institucion_educativa',
            key: 'institucion_educativa',
        },
        {
            title: 'Ciudad',
            width: 100,
            dataIndex: 'ciudad',
            key: 'ciudad',
        },
        {
            title: 'Graduado',
            key: 'operation',
            fixed: context.device === "lg"? "right": false,
            width: 100,
            render: (datos: any) => (
                datos.graduado ? <p>Si</p> : <p>No</p>
            )
        },

        // {
        //     title: 'Fecha graduación',
        //     width: 100,
        //     dataIndex: 'fecha_graduacion',
        //     key: 'fecha_graduacion',
        //     // render: ( datos : any ) => {
        //     //     <p>{ datos.graduado == true ? 'Sí' : 'No'} </p>
        //     // }
        // },
        // {
        //     title: 'Anexo',
        //     width: 100,
        //     dataIndex: 'anexo',
        //     key: 'anexo',
        //     render: ( datos : any ) => {
        //         <p>{ datos.graduado == true ? 'Sí' : 'No'} </p>
        //     }
        // },
        {
            title: (
                <>
                    <Row>
                        <Col span={24} className="">
                            Acciones
                        </Col>
                        <Col span={8}>
                            Ver
                        </Col>
                        <Col span={8}>
                            Editar
                        </Col>
                        <Col span={8}>
                            Eliminar
                        </Col>
                    </Row>
                </>
            ),
            width: 200,
            key: 'acciones',
            render: (datos: any, df: any, idx: number) => (
                <Row>
                    <Col span={8}>
                        <EyeOutlined />
                    </Col>
                    <Col span={8}>
                        <EditOutlined onClick={() => showModal(datos, idx)} />
                    </Col>
                    <Col span={8}>
                        <DeleteOutlined onClick={() => eliminarEducacion(idx)} />
                    </Col>
                </Row>
            )
        },
    ];

    const eliminarEducacion = ( idx : number ) => {
        const newArray = eduacionesFormales.filter( (x: any, idx_array: number) => idx_array !== idx);
        setEduacionesFormales(newArray)
    }

    const [openModal, setOpenModal] = useState(false);
    const [datosSelected, setDatosSelected] = useState({});
    const [indexDatosSelected, setIndexDatosSelected] = useState(0);
    const showModal = (datos: any, idx: number) => {
        setOpenModal(true);
        setDatosSelected(datos);
        setIndexDatosSelected(idx);
    }


    return (
        <>
            <Table columns={columns} dataSource={eduacionesFormales} />
            <ModalEdit
                datosSelected={datosSelected}
                openModal={openModal}
                setOpenModal={setOpenModal}
                setDatosSelected={setDatosSelected}
                indexDatosSelected={indexDatosSelected}
                eduacionesFormales={eduacionesFormales}
                setEduacionesFormales={setEduacionesFormales}
            />
        </>
    )
}
