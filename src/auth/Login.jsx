import { useState } from "react";
import { useAuth } from "./AuthContext";
import "./Register.css"

function Login() {
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const res = login(form);

    if (!res.success) {
      setMessage(res.message);
      return;
    }

    setMessage("Вы вошли!");
  };

  return (
    <div>
      <h2>Логин</h2>

      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input type="password" name="password" placeholder="Пароль" value={form.password} onChange={handleChange} />

        <button type="submit">Войти</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Login;