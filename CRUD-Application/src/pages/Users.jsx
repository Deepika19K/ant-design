import { useNavigate } from "react-router-dom";
import UserList from "../components/UserList";
import { toast } from "react-toastify";

function Users({ users, setUsers }) {
  const navigate = useNavigate();
  const handleDelete = (index) => {
  const filteredUsers = users.filter((_, i) => i !== index);
  setUsers(filteredUsers);
  toast.success("User deleted successfully");
};

  return (
    <div className="flex justify-center mt-10">
  <div className="w-3/4">
    <div className="flex mb-5">
      <h1 className="text-3xl font-bold"> User List</h1>
      <button onClick={() => navigate("/add-user")} className="bg-amber-500 text-white px-5 py-2 rounded-lg ml-190">
        + Add
      </button>
    </div>
    <UserList users={users} handleDelete={handleDelete} />
  </div>
</div>
  );
}

export default Users;