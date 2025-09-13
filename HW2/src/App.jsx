import React from "react";
import UserCard from "./components/UserCard";
import Button from "./components/Button";
import "./App.css";

export default function App() {
  const users = [
    { id: 1, name: "Иван Иванов", email: "ivan@example.com" },
    { id: 2, name: "Анна Петрова", email: "anna@example.com" },
    { id: 3, name: "Сергей Смирнов", email: "sergey@example.com" },
    { id: 4, name: "Мария Ким", email: "maria@example.com" },
  ];

  return (
    <div className="app">
      <h1>Список пользователей</h1>
      <div className="cards-container">
        {users.map((user) => (
          <UserCard key={user.id} name={user.name} email={user.email} />
        ))}
      </div>
      <Button text="Добавить пользователя" />
    </div>
  );
}