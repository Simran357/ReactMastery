import React from 'react';

const CommonInput = ({ type, name, error, label, id, placeholder, value, onChange }) => {
  return (
    <div className="flex flex-col w-full">
      {label && <label htmlFor={id} className="mb-1 font-semibold">{label}</label>}
      <input
        name={name}
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="rounded-xl p-2 border"
      />
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  );
};

export default CommonInput;
