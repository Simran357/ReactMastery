
import React, {  useState } from 'react'

const Counter = () => {
      const [Count, setCount] = useState(0)
 const [history, setHistory] = useState([])
  const [currentIndex,setCurrentIndex] = useState(0)
    const handleIncrement = () => {
    const newCount = Count + 1;
   const newHistory = history.slice(0, currentIndex + 1).concat(newCount);
        setCount(newCount);
        setHistory(newHistory);
    setCurrentIndex(currentIndex + 1);
  };
  const handleDecrement = () => {
    const newCount = Count - 1;
    const newHistory = history.slice(0, currentIndex + 1).concat(newCount);
    setCount(newCount);
    setHistory(newHistory);
    setCurrentIndex(currentIndex + 1);
    };
  
    const handleundo = () => { 
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex -1)
            setCount(history[currentIndex - 1])
     }
    };
    const handleredo = () => {
        if (currentIndex < history.length - 1) {
            setCurrentIndex(currentIndex + 1)
            setCount(history[currentIndex + 1]);
        }
     
    }
 
  return (
    <>
         <div 
         className="flex flex-col items-center p-6 bg-white shadow-lg rounded-xl gap-3 max-w-lg mx-auto mt-8">
        <h1
        className="text-yellow-500 font-bold"
        >Count : {Count}</h1>
        <div
       className="flex flex-row items-center p-6 bg-white shadow-lg rounded-xl gap-3 max-w-lg mx-auto mt-8">

        
          <button 
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"

          onClick={handleIncrement}>+</button>
          <button 
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"

          onClick={handleDecrement}>-</button>
        </div>
        <div
              className="flex flex-row items-center p-6 bg-white shadow-lg rounded-xl gap-3 max-w-lg mx-auto mt-8">

        
         
          <button 
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"

          onClick={handleundo}>undo</button>
          <button  
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"

          onClick={handleredo}>redo</button>
        </div>
      </div>
    </>
  );
};

export default Counter;
