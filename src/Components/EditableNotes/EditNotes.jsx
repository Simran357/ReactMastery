import React, { useReducer, useState } from 'react'


const initialState = []


const reducer = (Notes, action) => {
  switch (action.type) {
    case 'Add_Note': return [
      ...Notes,
      {
        id: Date.now(),
        NoteTitle: action.payload.title,
        NoteContent: action.payload.content,
        isEditing: false
      }]
    case 'Edit_Notes': return Notes.map((note) =>
      note.id === action.payload.id ? {
        ...note,
        isEditing: true
      } : note)

    case 'Delete_Notes': return Notes.filter((note) => note.id !== action.payload.id)

    case 'Save_Notes':
      return Notes.map((note) =>
        note.id === action.payload.id
          ? {
            ...note,
            NoteTitle: action.payload.title,
            NoteContent: action.payload.content,
            isEditing: false
          }
          : note
      )

    default:
      return Notes
  }

}
const EditNotes = () => {
  const [editedId, setEditId] = useState()
  const [Notes, dispatch] = useReducer(reducer, initialState)
  const [inputValue, setInputValue] = useState({
    text: '',
    Dis: ''
  })

  const handleSave = (event) => {
    event.preventDefault()
    if (editedId) {
      dispatch({ type: 'Save_Notes', payload: { id: editedId, title: inputValue.text, content: inputValue.Dis } })
      setEditId(null)
      setInputValue({
        text: '',
        Dis: ''

      })
    } else if (inputValue.text.trim() && inputValue.Dis.trim() !== "") {
      dispatch({
        type: 'Add_Note', payload: { title: inputValue.text, content: inputValue.Dis }
      })
      setInputValue({
        text: '',
        Dis: ''

      })
    }

  }

  const handleBlur = () => {
    if (editedId) {
      saveChanges();
    }
  }
  const handleKey = (e) => {
    if (e.key === 'Enter') {
      return saveChanges()
    } else if (e.key === 'Escape') {
      setEditId(null)
    }
  }

  const saveChanges = () => {
    if (editedId) {
      dispatch({ type: 'Save_Notes', payload: { id: editedId, title: inputValue.text, content: inputValue.Dis } })
      setEditId(null)
      setInputValue({
        text: '',
        Dis: ''

      })
    }
  }
  const handleEdit = (note) => {
    dispatch({ type: 'Edit_Notes', payload: { id: note.id } }) // 👈 yeh fix karo
    setInputValue({
      text: note.NoteTitle,
      Dis: note.NoteContent
    })
    setEditId(note.id) // 👈 yeh fix karo (pehle galti se note.isEditing set kar rahi thi)
  }

  return (
    <>

      <div className="flex flex-col items-center p-6 bg-white shadow-lg rounded-xl  mt-8 transition-all duration-300 ease-in-out">
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter Note Heading"
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={inputValue.text}
            onBlur={handleBlur}
            onKeyDown={handleKey}
            onChange={(e) => setInputValue({ ...inputValue, text: e.target.value })}
          />
          <textarea
            placeholder="Enter Note Description"
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={inputValue.Dis}
            onChange={(e) => setInputValue({ ...inputValue, Dis: e.target.value })}
          />
          <button
            onClick={handleSave}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition">
            Save
          </button>
        </form>
        <div
          className="flex mt-5">
        
          <div
            className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-4 ">

          {Notes.map((note) => (
            <div key={note.id} className="bg-white p-6 items-center rounded-xl shadow-2xl">
              {editedId === note.id ? (
                <h2 className="text-yellow-500 hover:scale-105 hover:text-shadow-lg font-bold text-center">Editing...</h2>
              ) : (
                <>
                    <h3 className="text-lg text-center font-semibold text-gray-800">{note.NoteTitle}</h3>
                  <p className="text-gray-600">{note.NoteContent}</p>
                </>
              )}

              <div className="flex justify-center flex-row gap-3 mt-3">
                <button
                  onClick={() => handleEdit(note)}
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => dispatch({ type: "Delete_Notes", payload: { id: note.id } })}
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
                >
                  Delete
                </button>
               
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>

    </>

  )
}

export default EditNotes