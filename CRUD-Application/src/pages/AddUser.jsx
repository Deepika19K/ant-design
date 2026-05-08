import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";

function AddUser({ users, setUsers }) {
  const navigate = useNavigate();
  const addUser = (data) => {
  setUsers([...users, data]);
  toast.success("User added successfully");
  navigate("/");
};

  return (
    <div className="flex justify-center mt-10">
  <div className="w-1/2">
    <div className="flex items-center gap-3 mb-5">
      <button onClick={() => navigate("/")}>
        <ArrowLeft size={28} />
      </button>
      <h1 className="text-3xl font-bold"> Add User</h1>
    </div>
    <UserForm addUser={addUser} />
  </div>
</div>
  );
}

export default AddUser;