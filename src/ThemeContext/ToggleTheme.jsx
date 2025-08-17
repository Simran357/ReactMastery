import React, { useContext } from 'react'
import { ThemeContext } from './Context'

const ToggleTheme = () => {
    
    const {Value ,toggletheme} = useContext(ThemeContext)
  return (
      <div  className="max-w-sm bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
          <p className={`text-sm text-white  hover:scale-105 shadow-lg rounded-xl p-4 font-bold whitespace-wrap  ${Value ? "bg-blue-700 hover:bg-blue-600" : "bg-green-500 hover:bg-green-600 -translate-y-2   translate-x-2"}`}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus accusamus eum cum dignissimos qui consectetur nobis saepe pariatur, tenetur, amet voluptatibus. Vel animi libero similique obcaecati voluptatibus, nobis soluta odio!</p>
          <button
              onClick={toggletheme}
              
              className={`text-sm mt-4 p-2  hover:scale-105 uppercase rounded-lg   text-white ${Value ? "bg-blue-700 hover:bg-blue-600" : "bg-green-500 hover:bg-green-600"}`}
          >toggle</button>
 </div>
  )
}

export default ToggleTheme