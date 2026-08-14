import React, { useState } from "react";
import {
  Button,
  FieldGroup,
  FieldRow,
  Form,
  Input,
  InputWrapper,
  Label,
  LoginBox,
  LoginContainer,
  Logo,
  LogoWrapper,
  PhoneRow,
  Select,
  Title,
  EyeIcon,
} from "./Login.style";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import logoImage from "../../assets/main/logo2.svg";
import backgroundImage from "../../assets/main/loginBg.svg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { customerRegister } from "../../redux/authSlice";
import {
  COUNTRIES,
  getDefaultCountry,
  PHONE_NUMBER_MAX_LENGTH,
  PHONE_NUMBER_MIN_LENGTH,
} from "../../utils/countries";
import { formatApiError } from "../../utils/apiError";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [defaultCountry] = useState(() => getDefaultCountry());
  const [form, setForm] = useState({
    full_name: "",
    company: "",
    country: defaultCountry.name,
    city: "",
    phone_country_code: defaultCountry.code,
    phone: "",
    email: "",
    password: "",
  });
  const [phoneError, setPhoneError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error } = useSelector((state) => state.auth);
  const nextPath = location.state?.from?.pathname || "/hardware";

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const selectedCountry = COUNTRIES.find((country) => country.name === form.country) || defaultCountry;

  const handleCountryChange = (countryName) => {
    const country = COUNTRIES.find((item) => item.name === countryName) || defaultCountry;
    setPhoneError("");
    setForm((prev) => ({
      ...prev,
      country: country.name,
      phone_country_code: country.code,
      phone: "",
    }));
  };

  const handlePhoneChange = (value) => {
    setPhoneError("");
    update("phone", value.replace(/[^\d\s-]/g, ""));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < PHONE_NUMBER_MIN_LENGTH || phoneDigits.length > PHONE_NUMBER_MAX_LENGTH) {
      setPhoneError(`Phone number should be ${PHONE_NUMBER_MIN_LENGTH}-${PHONE_NUMBER_MAX_LENGTH} digits.`);
      return;
    }

    const payload = {
      ...form,
      phone: phoneDigits,
      phone_country_code: selectedCountry.code,
    };

    dispatch(customerRegister(payload))
      .unwrap()
      .then((response) => {
        setSuccessMessage(response.message || "Please check your email to activate your account.");
      });
  };

  return (
    <LoginContainer backgroundImage={backgroundImage}>
      <LoginBox wide>
        <LogoWrapper>
          <Logo src={logoImage} />
        </LogoWrapper>
        <Title>Create Customer Account</Title>
        <Form onSubmit={handleSubmit}>
          <FieldRow>
            <FieldGroup>
              <Label>Full name</Label>
              <Input value={form.full_name} onChange={(e) => update("full_name", e.target.value)} required />
            </FieldGroup>
            <FieldGroup>
              <Label>Company</Label>
              <Input value={form.company} onChange={(e) => update("company", e.target.value)} />
            </FieldGroup>
          </FieldRow>

          <FieldRow>
            <FieldGroup>
              <Label>Country</Label>
              <Select value={form.country} onChange={(e) => handleCountryChange(e.target.value)} required>
                {COUNTRIES.map((country) => (
                  <option key={country.name} value={country.name}>
                    {country.name}
                  </option>
                ))}
              </Select>
            </FieldGroup>
            <FieldGroup>
              <Label>City</Label>
              <Input value={form.city} onChange={(e) => update("city", e.target.value)} required />
            </FieldGroup>
          </FieldRow>

          <Label>Phone</Label>
          <PhoneRow>
            <Select
              aria-label="Phone country code"
              value={form.country}
              onChange={(e) => handleCountryChange(e.target.value)}
              required
            >
              {COUNTRIES.map((country) => (
                <option key={country.name} value={country.name}>
                  {country.code} {country.name}
                </option>
              ))}
            </Select>
            <Input
              value={form.phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              inputMode="tel"
              maxLength={PHONE_NUMBER_MAX_LENGTH + 4}
              placeholder="Phone number"
              required
            />
          </PhoneRow>
          {phoneError && <p style={{ color: "#ff8f8f", margin: "-10px 0 14px" }}>{phoneError}</p>}

          <Label>Email</Label>
          <Input value={form.email} onChange={(e) => update("email", e.target.value)} type="email" required />
          <Label>Password</Label>
          <InputWrapper>
            <Input
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              type={showPassword ? "text" : "password"}
              required
            />
            <EyeIcon onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </EyeIcon>
          </InputWrapper>
          {error && <p style={{ color: "#ff8f8f", marginBottom: 12 }}>{formatApiError(error, "Registration failed.")}</p>}
          {successMessage && <p style={{ color: "#86efac", marginBottom: 12 }}>{successMessage}</p>}
          <Button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Register"}
          </Button>
          <p style={{ color: "#fff", marginTop: 16, width: "100%", textAlign: "center" }}>
            Already registered? <Link to="/customer-login" state={{ from: location.state?.from }} style={{ color: "#c084fc" }}>Log in</Link>
          </p>
        </Form>
      </LoginBox>
    </LoginContainer>
  );
};

export default Register;
