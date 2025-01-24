import React, { useState } from "react";
import { Table, Button, Input , Avatar,message} from "antd";
import type { ColumnsType } from "antd/es/table";
import {DeleteOutlined} from '@ant-design/icons';
import { deleteUser } from "../../../../services/agendaServices/useDeleteUser"; 
import useFetchData from "../../../../hook/useFetchData"; 

interface DataType {
  key: string;
  nombre: string;
  descripcion: string;
  avatar: string;
}

interface DataType {
  key: string;
  nombre: string;
  descripcion: string;
  avatar: string;
}

const TableAgenda: React.FC = () => {
  const [searchText, setSearchText] = useState<string>("");
  const { data, originalData, setData, setOriginalData , fetchData } = useFetchData();


  const handleSearch = (value: string) => {
    console.log("Filtrando por:", value);
    const filteredData = originalData.filter(
      (item) =>
        item.nombre.toLowerCase().includes(value.toLowerCase()) ||
        item.descripcion.toLowerCase().includes(value.toLowerCase())
    );
    setData(filteredData);
  };

  const handleDelete = async (key: string) => {
    try {
      await deleteUser(key);
      setOriginalData((prevData) => prevData.filter((item) => item.key !== key));
      setData((prevData) => prevData.filter((item) => item.key !== key));
      message.success(`Elemento con clave ${key} eliminado`);
      await fetchData(); // Actualiza los datos visibles en la tabla
    } catch (error) {
      console.error(error);
      message.error(`No se pudo eliminar el elemento con clave ${key}`);
    }
  };

  const columns: ColumnsType<DataType> = [
    {
      title: "Nombre",
      dataIndex: "nombre",
      key: "nombre",
      render: (_, record) => (
        <div style={{ display: "flex", alignItems: "center" }}>
          <Avatar src={record.avatar} style={{ marginRight: 8 }} />
          {record.nombre}
        </div>
      ),
    },
    {
      title: "Descripción",
      dataIndex: "descripcion",
      key: "descripcion",
    },
    {
      title: "Acción",
      key: "accion",
      render: (_, record) => (
        <Button
          type="primary"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleDelete(record.key)}
        />
      ),
    },
  ];

  return (
    <div>
      <Input
        placeholder="Buscar..."
        style={{ marginBottom: 16, width: 300 }}
        value={searchText}
        onChange={(e) => {
          const value = e.target.value;
          setSearchText(value);
          handleSearch(value);
        }}
      />
      <Table columns={columns} dataSource={data} />
    </div>
  );
};

export default TableAgenda;



