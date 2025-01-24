import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import 'antd/dist/reset.css'; // O 'antd/dist/antd.css' para v4

import PaginatedTable from './Pages/PaginatedTable'; 

function App() {

  return (

<Router>
      <Routes>
        <Route path="/" exact element={<PaginatedTable />} />
      </Routes>
    </Router>
  );
}

export default App;
