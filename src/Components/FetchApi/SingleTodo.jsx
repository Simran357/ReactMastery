import React from 'react';

const SingleTodo = ({
  todo,
  id,
  isEditing,
  editedValue,
  onEditClick,
  onChange,
  onSave
}) => {
  return (

    <div className="flex flex-col  justify-center  p-6 bg-white shadow-xl rounded-xl mt-4">
      <h1 className="text-lg text-center text-blue-500 font-light">
        {isEditing ? (
          <input
            type="text"
            value={editedValue}
            onChange={onChange}
            className="rounded-xl p-2 border w-full"
            placeholder="Edit todo"
          />
        ) : (
                <div className=" p-2 bg-gray-100 shadow-xl whitespace-nowrap rounded-xl">
          {todo}
            </div>
        )}
      </h1>

      <div className=" flex justify-center mt-4">
        {isEditing ? (
          <button
            onClick={onSave}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
          >
            Save
          </button>
        ) : (
          <button
            onClick={onEditClick}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
          >
            Edit
          </button>
        )}
      </div>
      </div>
   
  );
};

export default SingleTodo;
