import { useState } from "react";
import { useAuth } from "./AuthContext";

function Register() {
  const { register } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const res = register(form);

    if (!res.success) {
      setMessage(res.message);
      return;
    }

    setMessage("Успешная регистрация!");
    setForm({ username: "", email: "", password: "" });
  };

  return (
    <div>
      <h2>Регистрация</h2>

      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Имя" value={form.username} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input type="password" name="password" placeholder="Пароль" value={form.password} onChange={handleChange} />

        <button type="submit">Зарегистрироваться</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Register;