import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext";
import UserListPage from "./pages/UserListPage";

const App: React.FC = () => {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<UserListPage />} />
        </Routes>
      </Router>
    </UserProvider>
  );
};

export default App;

