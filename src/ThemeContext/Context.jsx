import React, { createContext, useState } from 'react'

export const ThemeContext = createContext()
const ThemeProvider = ({ children }) => {
    const [Value, setValue] = useState(true)

    const toggletheme = () => {
        setValue(!Value)
    }
    return (
        <ThemeContext.Provider value={{ Value, toggletheme }}>
            {children}
        </ThemeContext.Provider>

    )
}

export default ThemeProvider 