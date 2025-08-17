import React, { useEffect, useReducer, useRef, useState } from 'react'


const initialState = []
    const reducer = (state,action) => {
    switch(action.type) {
        case 'AddTodo':
            return [
                ...state,
                {
                    id: Date.now(),
                    todo: action.payload,
                    todoEdit: false
                }
                
            ]
           
        case 'EditTodo': return state.map((todo) =>
            todo.id === action.payload.id
            ? { ...todo, todoEdit: true } :
            todo
        )
        
        case 'DeleteTodo':
            return state.filter((todo)=> todo.id !== action.payload)
        case 'SAVE_TODO':
  return state.map((todo) =>
    todo.id === action.payload.id
      ? { ...todo, todo: action.payload.text, todoEdit: false }
      : todo
  )

        default:
            return state;
        }
        
    }


const TodoList = () => {
    const [todos, dispatch] = useReducer(reducer,initialState)
    const inputRef = useRef(null)
    const [editId,setEditId]= useState()
    const [inputvalue,setInputValue] = useState("")
    const handleAdd = (e) => {
        e.preventDefault();
        if(editId) { dispatch({type:'SAVE_TODO',payload:{ id: editId, text: inputvalue }})
         setEditId(null);
  setInputValue('');} 
        else if (inputvalue.trim() !== '') {
            dispatch({ type: 'AddTodo', payload: inputvalue })   
        }
        setInputValue('')
      
    }

 
    useEffect(() => {
  if (editId && inputRef.current) {
    inputRef.current.focus();
  }
}, [editId]);
    const editTodo=(id,text)=>{
setEditId(id)
setInputValue(text)
dispatch({type:'EditTodo',payload:{ id}})
    }

 const handleBlur = () => {
    if (editId) {
      saveChanges();
    }
  };
  const handleKey = (e) => {
    console.log(e.key);
    if (e.key === "Enter") {
      saveChanges();
    } else if(e.key === 'Escape'){
      setEditId(null)
     }
  };

   const saveChanges = () => {
    if (editId !== null) { 
        dispatch({type:'SAVE_TODO',payload:{ id: editId, text: inputvalue }})
    }
  setEditId(null)
  setInputValue('')
 
  };
    useEffect(()=>{
        inputRef.current.focus()
    },[inputRef])
  return (
      <>
     <div className="flex flex-col items-center p-6 bg-white shadow-lg rounded-xl max-w-xl mx-auto mt-8">
  <form className="w-full flex flex-col gap-4">
    <input
      ref={inputRef}
      type="text"
      placeholder="Enter Todo"
      value={inputvalue}
      onBlur={handleBlur}
      onKeyDown={handleKey}
      onChange={(e) => setInputValue(e.target.value)}
      className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
    <button
      onClick={handleAdd}
      disabled={!inputvalue.trim()}
      className={`px-4 py-2 rounded-lg text-white transition ${
        inputvalue.trim()
          ? "bg-blue-500 hover:bg-blue-600"
          : "bg-gray-300 cursor-not-allowed"
      }`}
    >
      {editId ? "Save" : "Add"}
    </button>
  </form>

  <ul className="w-full mt-6 space-y-4">
    {todos.map((todo) => (
      <li
        key={todo.id}
        className="flex flex-col gap-5 justify-between items-center bg-gray-100 p-4 rounded-lg shadow-sm"
      >
        <span className="text-gray-800 font-medium">
          {editId === todo.id ? (
            <span className="text-yellow-500 font-bold">(Editing...)</span>
          ) : (
            todo.todo
          )}
        </span>
        {editId !== todo.id && (
          <div className="flex gap-3">
            <button
              onClick={() => editTodo(todo.id, todo.todo)}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
            >
              Edit
            </button>
            <button
              onClick={() => dispatch({ type: "DeleteTodo", payload: todo.id })}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
            >
              Delete
            </button>
          </div>
        )}
      </li>
    ))}
  </ul>
</div>

      </>
  )
}

export default TodoList