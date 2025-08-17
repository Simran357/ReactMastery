import { useState } from "react";
import { loginForm } from "./Config";
import Form from "./Form";
import { useNavigate } from "react-router-dom";
import { ValidateLogin } from "./ValidationLogin";

const Login = () => {
  const initialState = {
    email: '',
    password: '',
  };

  const [LoginformData, setLoginFormData] = useState(initialState);
  const [LoginSavedInfo, setLoginSavedInfo] = useState(null);
  const navigate = useNavigate();

  const handleLoginSuccess = (data) => {
   setLoginSavedInfo({
  name: data.name,
      email: data.email
})
 setLoginFormData(initialState)
  };
  
  return (
    <Form
      formControls={loginForm}
      formData={LoginformData}
      setFormData={setLoginFormData}
      validate={ValidateLogin}
      onSuccess={handleLoginSuccess}
      buttonText={"LOGIN"}
      text={"Sign Up"}
      onClick={() => navigate("/RegisterForm")}
      SavedInfo={LoginSavedInfo}
      initialState={initialState}
    />
  );
};

export default Login;
