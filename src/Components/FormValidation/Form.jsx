import React, { useState } from "react";
import CommonInput from "./CommonInput";
import CommmonButton from "./CommmonButton";

const FormTypes = {
  INPUT: "input",
  SELECT: "select",
  TEXTAREA: "textarea",
};

const Form = ({
  formControls = [],
  formData = {},
  setFormData,
  validate,
  onSuccess,
  buttonText,
  text,
  onClick,
  SavedInfo,
  initialState
}) => {
  const [errors, setErrors] = useState({});

 const handleSubmit = (e) => {
  e.preventDefault();

  const validationErrors = validate ? validate(formData) : {};
  if (Object.keys(validationErrors).length === 0) {
    if (onSuccess && typeof onSuccess === 'function') {
      onSuccess(formData);
    }
  if (setFormData) {
  const emptyForm = {};
  for (let key in formData) emptyForm[key] = '';
  setFormData(emptyForm);
}

    setErrors({});
  } else {
    setErrors(validationErrors);
  }
};


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));
  };

  function RenderFormElement(getCurrentItem) {
    return (
      <div className="w-full" key={getCurrentItem.name}>
        <CommonInput
          label={getCurrentItem.label}
          name={getCurrentItem.name}
          id={getCurrentItem.id}
          type={getCurrentItem.type}
          placeholder={getCurrentItem.placeholder}
          value={formData[getCurrentItem.name]}
          onChange={handleChange}
          error={errors?.[getCurrentItem.name]}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col max-w-full items-center gap-5 p-6 bg-white shadow-xl rounded-xl mt-4">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 items-center p-6 bg-slate-200 shadow-xl rounded-xl mt-4"
      >
        {formControls?.length
          ? formControls.map((control) => RenderFormElement(control))
          : null}

        <CommmonButton>{buttonText || "Submit"}</CommmonButton>
      </form>

      <CommmonButton onClick={onClick}>{text}</CommmonButton>

      {SavedInfo && (
        <div className="flex flex-col text-bold text-xl items-center gap-5 p-4 bg-slate-50 shadow-2xl rounded-xl mt-4">
          <h1>{SavedInfo.email}</h1>
          <h1>{SavedInfo.name || "No name"}</h1>
        </div>
      )}
    </div>
  );
};

export default Form;
