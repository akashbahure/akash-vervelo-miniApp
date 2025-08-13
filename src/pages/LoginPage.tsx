import { useState } from "react";
import { PageLayout } from "../components/PageLayout";
import { FormInput } from "../components/FormInput";
import { SubmitButton } from "../components/SubmitButton";
import { useNavigate } from "@tanstack/react-router";
import "../styles/LoginPage.css";

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    form?: string;
  }>({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!email) newErrors.email = "Email required";
    if (!password) newErrors.password = "Password required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const { email: savedEmail, password: savedPassword } =
        JSON.parse(savedUser);
      if (email === savedEmail && password === savedPassword) {
        alert("Login successful!");
        navigate({ to: "/" });
      } else {
        setErrors({ form: "Invalid email or password" });
      }
    } else {
      setErrors({ form: "No registered user found" });
    }
  };

  return (
    <PageLayout title="Login">
      <div className="login-container">
        {errors.form && <p className="login-error">{errors.form}</p>}
        <form onSubmit={handleSubmit} className="login-form">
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
            <SubmitButton label="Login" />
          </div>{" "}
        </form>
      </div>
    </PageLayout>
  );
};
