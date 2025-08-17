import React, { useEffect, useRef, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

const EditInput = () => {
  const [inputIndexValue, setInputIndexValue] = useState("");
  const [name, setName] = useState("");
  const inputRef = useRef(null);
  // const Navigate = useNavigate()
  const [items, setItems] = useState([
    {
      id: 1,
      Name: "simran"
    },
    {
      id: 2,
      Name: "sharma"
    },
    {
      id: 3,
      Name: "jashan"
    },
    {
      id: 4,
      Name: "shubh"
    }

  ]);

  const handleEditedValue = (id, text) => {
    setName(text);
    setInputIndexValue(id);
  };
  console.log(inputIndexValue, name);
  useEffect(() => {
    if (inputIndexValue !== null && inputRef.current) {
      inputRef.current.focus();
    }
  },[inputIndexValue]);
  const handleBlur = () => {
    if (inputIndexValue !== null) {
      saveChanges();
    }
  };
  const handleKey = (e) => {
    console.log(e.key);
    if (e.key === "Enter") {
      saveChanges();
    } else if(e.key === 'Escape'){
      setInputIndexValue(null)
     }
  };
  const saveChanges = () => {
    if (inputIndexValue !== null) {
      setItems(items.map(items => items.id === inputIndexValue ? { ...items, Name: name } : items))
    }
  setInputIndexValue(null)
  };
  return (
    <>
      <div
     className="flex flex-col items-center p-6 bg-white shadow-lg rounded-xl max-w-xl mx-auto gap-5 mt-8">
  <h1 className="text-2xl font-bold text-center text-gray-800">Editable Input</h1>

  {items.map((item) =>
    inputIndexValue === item.id ? (
      <input
        ref={inputRef}
        type="text"
        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={name}
        placeholder="Enter your name"
        onBlur={handleBlur}
        onKeyDown={handleKey}
        onChange={(e) => setName(e.target.value)}
      />
    ) : (
      <div
        onClick={() => handleEditedValue(item.id, item.Name)}
        className="flex justify-between max-w-xl items-center bg-gray-100 hover:bg-gray-200 p-3 rounded-lg gap-20 cursor-pointer  "
      >
        <span className="text-gray-800 font-medium">{item.Name}</span>
          <button
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition">
          Edit</button>
      </div>
    )
  )}
</div>

    </>
  );
};

export default EditInput;
