import { useMemo, useState } from "react";
import useFetch from "./hooks/useFetch";
import { fetchUsers } from "./services/userService";
import UserList from "./components/UserList";
import SearchInput from "./components/SearchInput";
import "./App.css";

export default function App() {
  const { data, loading, error } = useFetch(fetchUsers);
  const [search, setSearch] = useState(""); 

  const filteredUsers = useMemo(() => {
    return data.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);
  if (loading) return <p className="loading">Загрузка...</p>;
  if (error) return <p className="error">Ошибка: {error}</p>;

  return (
    <div className="app-container">
      <h1>Список пользователей</h1>
      <SearchInput value={search} onChange={setSearch} /> {}
      <UserList users={filteredUsers} />
    </div>
  );
}
