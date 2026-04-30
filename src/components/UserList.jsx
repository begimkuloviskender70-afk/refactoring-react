import "./UserList.css";

export default function UserList({ users }) {
  return (
    <div className="user-list">
      {users.map((user) => (
        <div key={user.id} className="user-item">
          <p>{user.name}</p>
        </div>
      ))}
    </div>
  );
}
