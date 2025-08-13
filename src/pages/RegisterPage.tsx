import { useState } from "react";
import { PageLayout } from "../components/PageLayout";
import { FormInput } from "../components/FormInput";
import { SubmitButton } from "../components/SubmitButton";
import { useNavigate } from "@tanstack/react-router";
import "../styles/RegisterPage.css";

export const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ username?: string; email?: string; password?: string }>({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!username) newErrors.username = "Username required";
    if (!email) newErrors.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email";
    if (!password) newErrors.password = "Password required";
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      localStorage.setItem("user", JSON.stringify({ username, email, password }));
      alert("Registration successful!");
      navigate({ to: "/login" });
    }
  };

  return (
    <PageLayout title="Register">
      <div className="register-container">
        <form onSubmit={handleSubmit} className="register-form">
          <FormInput
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={errors.username}
            placeholder="Enter your username"
          />
          <FormInput
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            placeholder="Enter your email"
          />
          <FormInput
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            type="password"
            placeholder="Enter your password"
          />
          <div className="submit-btn">
            <SubmitButton label="Register" />
          </div>
        </form>
      </div>
    </PageLayout>
  );
};
