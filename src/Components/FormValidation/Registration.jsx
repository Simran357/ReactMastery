import { useState } from "react";
import { Register } from "./Config";
import Form from "./Form";
import { useNavigate } from "react-router-dom";
import { validateRegister } from "./ValidateRegister";

const RegisterForm = () => {
  const initialState = {
    name: '',
    email: '',
    password: '',
  };

  const [RegisterFormVal, setRegisterFormVal] = useState(initialState);
  const [RegisSavedInfo, setRegisSavedInfo] = useState(null);
  const navigate = useNavigate();

  const handleRegisterSuccess = (data) => {
    setRegisSavedInfo({
      name: data.name,
      email: data.email,
    });
    setRegisterFormVal(initialState); // optional: reset form
  };
  console.log(RegisterFormVal)

  return (
    <Form
      formControls={Register}
      formData={RegisterFormVal}
      setFormData={setRegisterFormVal}
      validate={validateRegister}
      onSuccess={handleRegisterSuccess}
      buttonText={"Sign Up"}
      text={"Sign In"}
      onClick={() => navigate("/Login")}
      SavedInfo={RegisSavedInfo}
      initialState={initialState}
    />
  );
};

export default RegisterForm;
