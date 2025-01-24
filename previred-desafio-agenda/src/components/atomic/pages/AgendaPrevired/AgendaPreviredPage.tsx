import React from "react";
import TableAgenda from "../../molecules/Table/TableAgenda";
import DrawerAgenda from "../../molecules/Drawer/DrawerAgenda";


const AgendaPreviredPage: React.FC = () => {
  return (
    <>
    <div style={{ padding: "20px", textAlign: "left"}}>
      <h1>Agenda Previred - Mi agenda de contactos laboral</h1>
      <h3>Aqui podra buscar todos los contactos agregados,agregar y eliminar contactos no deseados.</h3>
      <DrawerAgenda/>
    </div>

    <div style={{ padding: "20px", textAlign: "left" }}>
      <h2>Contactos Previred</h2>
      <TableAgenda/>
    </div>
    </>
  );
};

export default AgendaPreviredPage;