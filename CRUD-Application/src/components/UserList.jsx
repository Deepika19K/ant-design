import { useNavigate } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";

function UserList({ users, handleDelete }) {
  const navigate = useNavigate();

  return (
    <table className="w-3/4 border">
      <thead className="text-gray-600">
        <tr>
        <th className="p-3 border">S.NO</th>
        <th className="p-3 border">Name</th>
        <th className="p-3 border">Email</th>
        <th className="p-3 border">Age</th>
        <th className="p-3 border">Actions</th>
        </tr>
     </thead>

      <tbody>
  {users.length > 0 ? (
    users.map((user, index) => (
      <tr key={index}>
        <td className="p-3 border text-center">
          {index + 1}
        </td>
        <td className="p-3 border text-center">{user.name}</td>
        <td className="p-3 border text-center">{user.email}</td>
        <td className="p-3 border text-center">{user.age}</td>
        <td className="p-3 border">
          <div className="flex justify-center gap-3">
            <button onClick={() => navigate(`/edit-user/${index}`)} >
              <Pencil size={18} className="text-blue-500"/>
            </button>
            <button onClick={() => handleDelete(index)}>
              <Trash2 size={18} className="text-red-500" />
            </button>
          </div>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="5" className="text-center p-5"> No Users Added </td></tr>
  )}
</tbody>
    </table>
  );
}

export default UserList;