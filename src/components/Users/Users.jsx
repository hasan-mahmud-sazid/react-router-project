import { useLoaderData } from "react-router-dom";
import "./Users.css";
import User from "../User/User";

const Users = () => {
  const users = useLoaderData();

  return (
    <div className="users-container">
      <h2 className="users-title">Our Users: {users.length}</h2>
      <p className="users-subtitle">Fantastic and Vodro Users</p>

      <div className="users-grid">
        {users.map((eachUser) => (
          <User key={eachUser.id} user={eachUser}></User>
        ))}
      </div>
    </div>
  );
};

export default Users;
