import React, { useEffect } from "react";
import useStore from "../store/store.jsx";

export default function UsersPage() {
  const { users, usersLoading, usersError, fetchUsers } = useStore((s) => ({
    users: s.users,
    usersLoading: s.usersLoading,
    usersError: s.usersError,
    fetchUsers: s.fetchUsers,
  }));

  useEffect(() => {
    if (users.length === 0) fetchUsers();
  }, [fetchUsers, users.length]);

  if (usersLoading) return <div>Загрузка пользователей...</div>;
  if (usersError) return <div>Ошибка: {usersError}</div>;

  return (
    <div>
      <h2>Пользователи</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            <strong>{u.name}</strong> — {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
