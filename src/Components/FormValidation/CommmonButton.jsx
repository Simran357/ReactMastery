import React from 'react'

const CommmonButton = ({ onClick, children }) => {
  return (
    <div>

          <button
              onClick={onClick}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"

          >{children}</button>
    </div>
  )
}

export default CommmonButton