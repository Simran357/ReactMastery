import React, { useRef, useState, useCallback } from 'react';
import debounce from 'lodash/debounce';

const DebouncingSearch = () => {
  const [searchVal, setSearchVal] = useState('');
  const [editVal, setEditVal] = useState('');
  const [currentEditId, setCurrentEditId] = useState(null);
  const [display, setDisplay] = useState([]);

  const inputRef = useRef(null);

  const fetchDebounceApi = useCallback(
    debounce(async (val) => {
      try {
        const Api = await fetch(`https://api.github.com/search/users?q=${val}`);
        if (!Api.ok) {
          console.error('HTTP error:', Api.status);
          return;
        }
        const res = await Api.json();
        if (res.items) {
          setDisplay(res.items);
        }
      } catch (error) {
        console.error('Failed to fetch:', error);
      }
    }, 500),
    []
  );

  const handleOnClick = () => {
    if (searchVal.trim()) {
      fetchDebounceApi(searchVal);
      setSearchVal('');
      setCurrentEditId(null);
    }
  };

  const handleSave = () => {
    const updated = display.map((item) =>
      item.id === currentEditId ? { ...item, login: editVal } : item
    );
    setDisplay(updated);
    setEditVal('');
    setCurrentEditId(null);
  };

  const handleCurrentInput = (login, id) => {
    setEditVal(login);
    setCurrentEditId(id);
   
      
    
  };

  return (
    <>
      <div
        className="flex flex-col p-6 gap-5 items-center bg-white shadow-xl rounded-xl ">


      <div 
      className="flex flex-row p-6 gap-5   bg-gray-50 shadow-xl rounded-xl ">
        <input
          type="text"
          ref={inputRef}
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="p-2 border rounded-xl w-full"
        />
        
          <button
          className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition"
            onClick={handleOnClick}
          >
            Search
          </button>
      
      </div>

      <div
        
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 p-3">
        {display && display.length > 0 ? (
          display.map((item) => (
            <div
              key={item.id}
              className="flex gap-2  hover:scale-105  justify-between items-center p-4 border rounded-xl shadow-md bg-gray-50"
            >
              {currentEditId === item.id ? (
                <input
                  type="text"
                  value={editVal}
                  onChange={(e) => setEditVal(e.target.value)}
                  className="p-2 border rounded-xl w-full mr-2"
                />
              ) : (
                <h1 className="text-yellow-500 text-center font-semibold text-lg">{item.login}</h1>
              )}
              <button
                onClick={() => handleCurrentInput(item.login, item.id)}
                className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition"
              >
                {currentEditId === item.id ? 'Editing' : 'Edit'}
              </button>
              {currentEditId && currentEditId === item.id? (
          <button
             className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition"
            onClick={handleSave}
          >
            Save
          </button>):null}
            </div>
          ))
        ) : (
          <span className="text-yellow-500 font-bold">(No items searched...)</span>
        )}
        </div>
      </div>
    </>
  );
};

export default DebouncingSearch;
