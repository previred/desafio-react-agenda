import { useState, useEffect } from 'react';
import { message } from 'antd';
import { fetchUsers } from '../services/agendaServices/useGetUser';


interface DataType {
  key: string;
  nombre: string;
  descripcion: string;
  avatar: string;
}

const useFetchData = () => {
  const [data, setData] = useState<DataType[]>([]);
  const [originalData, setOriginalData] = useState<DataType[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const users = await fetchUsers();

      const formattedData = users.map((user) => ({
        key: user.id,
        nombre: user.name || "Sin nombre",
        descripcion: user.description || "Sin descripción",
        avatar: user.photo || "https://via.placeholder.com/40",
      }));

      setData(formattedData);
      setOriginalData(formattedData);
    } catch (error) {
      console.error(error);
      message.error("No se pudieron cargar los datos.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, originalData, setData, setOriginalData , fetchData };
};

export default useFetchData;