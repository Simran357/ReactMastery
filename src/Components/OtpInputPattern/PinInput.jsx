import React, { useRef, useState } from "react";

const PinInput = () => {
  const input_Pin = 6;
  const inputRef = useRef([]);
  const [display, setdisplay] = useState();
  const [Input, setInput] = useState(Array(input_Pin).fill(""));
  const handleBlur = (e, index) => {
    e.preventDefault();
    if (Input.length > index - 1) {
      handleSave();
      setInput(Array(input_Pin).fill(""));
    }
  };
  const handleKey = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newOtp = [...Input];
      if (newOtp[index]) {
        newOtp[index] = "";
      } else if (index > 0) {
        inputRef.current[index - 1]?.focus();
        newOtp[index - 1] = "";
      }
      setInput(newOtp);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      handleSave();
    }
  };
  const handleChange = (e, index) => {
    //  e.preventDefault()
    const value = e.target.value;
    const Pin = [...Input];
    Pin[index] = value;
    setInput(Pin);
    if (value && index < input_Pin - 1) {
      inputRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const PasteOtp = e.clipboardData.getData("text").slice(0, input_Pin);
    const newOtp = PasteOtp.split("").concat(
      Array(input_Pin - PasteOtp.length).fill("")
    );
    setInput(newOtp);
      inputRef.current[input_Pin - 1]?.focus();
  };
  const handleSave = (e) => {
    e.preventDefault();
    const finalPin = Input.join("");
    setdisplay(finalPin);
    setInput(Array(input_Pin).fill(""));
    inputRef.current[0]?.focus();
  };
  return (
    <>
      <div className="flex flex-col bg-white shadow-lg mt-8 p-6 items-center rounded-xl  max-w-lg m-auto">
        <div className="flex flex-col bg-gray-50 shadow-lg justify-center p-4 items-center rounded-xl  ">
          <form className="flex flex-row gap-2">
            {Input.map((value, index) => (
              <input
                key={index}
                onPaste={handlePaste}
                ref={(el) => (inputRef.current[index] = el)}
                inputMode="numeric"
                maxLength={1}
                value={value}
                onChange={(e) => {
                  handleChange(e, index);
                }}
                onBlur={(e) => handleBlur(e, index)}
                onKeyDown={(e) => handleKey(e, index)}
                className="w-12 h-12 text-center text-xl mx-1 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              />
            ))}

            <button
              onClick={(e) => handleSave(e)}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
            >
              save
            </button>
          </form>
        </div>
        <div>
          {display && (
            <p className="text-lg font-bold  text-green-500 mt-10">
              Pin : {display}
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default PinInput;
