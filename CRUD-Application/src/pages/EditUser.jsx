import { useNavigate, useParams } from "react-router-dom";
import UserForm from "../components/UserForm";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";

function EditUser({ users, setUsers }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const user = users[id];
  const updateUser = (data) => {
  const updatedUsers = [...users];
  updatedUsers[id] = data;
  setUsers(updatedUsers);
  toast.success("User updated successfully");
  navigate("/");
};

  return (
    <div className="flex justify-center mt-10">
  <div className="w-1/2">
    <div className="flex items-center gap-3 mb-5">
      <button onClick={() => navigate("/")}>
        <ArrowLeft size={28} />
      </button>
      <h1 className="text-3xl font-bold">Edit User</h1>
    </div>
    <UserForm addUser={updateUser} editData={user} isEdit={true}/>

  </div>
</div>
  );
}

export default EditUser;