import React, { useContext } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { AuthContext } from "../../Context/AuthContext";
import { useUsers } from "../../hooks/useUsers";
import "./Admin.css";

function ManageUsers() {
  const { currentUser, role } = useContext(AuthContext);
  const users = useUsers();

  if (!currentUser || role !== "admin") {
    return <p>This page is for admins only.</p>;
  }

  async function handleRoleChange(uid, newRole) {
    try {
      await updateDoc(doc(db, "users", uid), { role: newRole });
      // الجدول هيتحدّث لوحده لأن useUsers بيراقب Firestore
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="admin-page">
      <h1>Manage Users</h1>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.uid}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.uid, e.target.value)}
                    disabled={user.uid === currentUser.uid}
                    title={user.uid === currentUser.uid ? "You can't change your own role" : ""}
                  >
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageUsers;