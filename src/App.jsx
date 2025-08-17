import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import EditInput from "./Components/EditableNmaeInput/EditInput";
import TodoList from "./Components/EditableTodo/TodoList";
import EditNotes from "./Components/EditableNotes/EditNotes";
import OtpInput from "./Components/OtpInputPattern/OtpInput";
import Counter from "./Components/CounterUndoRedo/Counter";
import FetchingApi from "./Components/FetchApi/FetchingApi";
import TriggersearchTerm from "./Components/FetchApi/triggerSearchTerm";
import PinInput from "./Components/OtpInputPattern/PinInput";
import DebouncingSearch from "./Components/DebouncingSearch";
import ToggleTheme from "./ThemeContext/ToggleTheme";
import Login from "./Components/FormValidation/Login";
import RegisterForm from "./Components/FormValidation/Registration";
import TrailInput from "./Components/Trail";

const App = () => {
  const [isOpen, setClose] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-200 via-purple-100 to-blue-100 text-gray-800 font-sans flex flex-col justify-center items-center p-6 gap-6 transition-all duration-300 ease-in-out">
      <button
        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
        onClick={() => setClose((prev) => !prev)}
      >
        {isOpen ? "Close Menu" : "Open Menu"}
      </button>

      {isOpen && (
        <nav
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 bg-white/70 p-6 rounded-2xl shadow-xl backdrop-blur-sm  transition">
          {[
            ["Edit Input", "/"],
            ["Editable Todos", "/TodoList"],
            ["Undo/Redo Counter", "/Counter"],
            ["Editable Notes", "/EditNotes"],
            ["OTP Input", "/OtpInput"],
            ["Pin Input", "/PinInput"],
            ["Trigger Search", "/TriggersearchTerm"],
            ["Debounced Search", "/DebouncingSearch"],
            ["Toggle Theme", "/ToggleTheme"],
            ["Form Validation", "/Login"],
            ["Trail Input", "/TrailInput"]

          ].map(([label, path], i) => (
            <button
              key={i}
              onClick={() => navigate(path)}
              className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition"
            >
              {label}
            </button>
          ))}
        </nav>
      )}

      {isOpen && (
        <div className="flex mt-6 items-center">
          <Routes>
            <Route path="/" element={<EditInput />} />
            <Route path="/TodoList" element={<TodoList />} />
            <Route path="/EditNotes" element={<EditNotes />} />
            <Route path="/OtpInput" element={<OtpInput />} />
            <Route path="/PinInput" element={<PinInput />} />
            <Route path="/Counter" element={<Counter />} />
            <Route path="/FetchingApi" element={<FetchingApi />} />
            <Route path="/TriggersearchTerm" element={<TriggersearchTerm />} />
            <Route path="/DebouncingSearch" element={<DebouncingSearch />} />
            <Route path="/ToggleTheme" element={<ToggleTheme />} />
            <Route path="/Login" element={<Login/>} />
            <Route path="/RegisterForm" element={<RegisterForm />} />
            <Route path="/TrailInput" element={<TrailInput />} />

          </Routes>
        </div>
      )}
    </div>
  );
};

export default App;
