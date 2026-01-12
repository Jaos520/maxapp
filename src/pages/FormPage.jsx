import { useState } from "react";

export default function FormPage() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("Отправка...");

    try {
      const res = await fetch("https://httpbin.org/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
      });

      if (!res.ok) throw new Error("Ошибка запроса");

      setStatus("Успешно отправлено ✅");
    } catch (err) {
      setStatus("Ошибка ❌");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Форма</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Введите имя"
        />
        <br /><br />

        <button type="submit">Отправить</button>
      </form>

      <p>{status}</p>
    </div>
  );
}
