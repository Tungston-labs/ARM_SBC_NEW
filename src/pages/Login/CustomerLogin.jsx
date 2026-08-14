import React, { useState } from "react";
import {
  Button,
  Form,
  Input,
  InputWrapper,
  Label,
  LoginBox,
  LoginContainer,
  Logo,
  LogoWrapper,
  Title,
  EyeIcon,
} from "./Login.style";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import logoImage from "../../assets/main/logo.svg";
import backgroundImage from "../../assets/main/login.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { customerLogin } from "../../redux/authSlice";
import { formatApiError } from "../../utils/apiError";
import { resendCustomerVerification } from "../../services/authService";

const CustomerLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error } = useSelector((state) => state.auth);
  const nextPath = location.state?.from?.pathname || "/hardware";
  const [resendStatus, setResendStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(customerLogin({ email, password }))
      .unwrap()
      .then(() => navigate(nextPath, { replace: true }));
  };

  return (
    <LoginContainer backgroundImage={backgroundImage}>
      <LoginBox>
        <LogoWrapper>
          <Logo src={logoImage} />
        </LogoWrapper>
        <Title>Customer Login</Title>
        <Form onSubmit={handleSubmit}>
          <Label>Email</Label>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />

          <Label>Password</Label>
          <InputWrapper>
            <Input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              required
            />
            <EyeIcon onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </EyeIcon>
          </InputWrapper>

          <p style={{ width: "100%", textAlign: "right", marginBottom: 12 }}>
            <Link to="/reset-password" style={{ color: "#FFF", fontSize: "0.9rem" }}>
              Forgot password?
            </Link>
          </p>

          {error && <p style={{ color: "#ff8f8f", marginBottom: 12 }}>{formatApiError(error, "Login failed.")}</p>}
          {formatApiError(error, "").toLowerCase().includes("verify") && (
            <button
              type="button"
              onClick={() => {
                resendCustomerVerification(email)
                  .then((response) => setResendStatus(response.message || "Verification email sent."))
                  .catch((err) => setResendStatus(formatApiError(err.response?.data, "Could not resend verification email.")));
              }}
              style={{ background: "transparent", border: 0, color: "#FFF", marginBottom: 12, cursor: "pointer" }}
            >
              Resend verification email
            </button>
          )}
          {resendStatus && <p style={{ color: "#86efac", marginBottom: 12 }}>{resendStatus}</p>}
          <Button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Log In"}
          </Button>
          <p style={{ color: "#fff", marginTop: 16, width: "100%", textAlign: "center" }}>
            New customer? <Link to="/register" state={{ from: location.state?.from }} style={{ color: "#FFF" }}>Create account</Link>
          </p>
        </Form>
      </LoginBox>
    </LoginContainer>
  );
};

export default CustomerLogin;
