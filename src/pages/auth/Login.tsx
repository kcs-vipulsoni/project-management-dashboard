import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/hooks/redux";
import { loginUser } from "@/store/auth/authThunks";
import FormField from "@/components/common/FormField";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await dispatch(
        loginUser({
          email,
          password,
        })
      ).unwrap();

      navigate("/dashboard");
    } catch (error) {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="login-wrap">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
        >
        <div className="login-box">
          <h1>Login</h1>
          <FormField label="">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormField>
          <FormField label="">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </FormField>
            <button type="submit">
              Login
            </button>
          </div>
        </form>
    </div>
  );
}

export default Login;