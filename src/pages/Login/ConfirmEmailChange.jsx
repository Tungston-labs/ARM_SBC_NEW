import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Button,
  LoginBox,
  LoginContainer,
  Logo,
  LogoWrapper,
  Title,
} from "./Login.style";
import logoImage from "../../assets/main/logo2.svg";
import backgroundImage from "../../assets/main/loginBg.svg";
import { confirmCustomerEmailChange } from "../../services/authService";
import { formatApiError } from "../../utils/apiError";

const ConfirmEmailChange = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("Confirming email change...");
  const [error, setError] = useState("");

  useEffect(() => {
    confirmCustomerEmailChange(token)
      .then((response) => setStatus(response.message || "Email address updated."))
      .catch((err) => {
        setError(formatApiError(err.response?.data, "Could not confirm email change."));
        setStatus("");
      });
  }, [token]);

  return (
    <LoginContainer backgroundImage={backgroundImage}>
      <LoginBox>
        <LogoWrapper>
          <Logo src={logoImage} />
        </LogoWrapper>
        <Title>Email Change</Title>
        {status && <p style={{ color: "#fff", marginBottom: 18 }}>{status}</p>}
        {error && <p style={{ color: "#ff8f8f", marginBottom: 18 }}>{error}</p>}
        <Button as={Link} to="/customer-login" style={{ textDecoration: "none", textAlign: "center" }}>
          Go to Login
        </Button>
      </LoginBox>
    </LoginContainer>
  );
};

export default ConfirmEmailChange;
