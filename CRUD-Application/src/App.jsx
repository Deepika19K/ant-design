import { BrowserRouter, Routes, Route } from "react-router-dom";
import Users from "./pages/Users";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './App.css'

function App() {
  const [users, setUsers] = useState([]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Users users={users} setUsers={setUsers}/>}/>
        <Route path="/add-user" element={<AddUser users={users} setUsers={setUsers}/>}/>
         <Route path="/edit-user/:id" element={ <EditUser users={users} setUsers={setUsers} />}/>
      </Routes>
          <ToastContainer position="top-right" autoClose={2000}/>
    </BrowserRouter>
  );
}

export default App;