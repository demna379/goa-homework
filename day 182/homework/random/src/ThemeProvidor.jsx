import { createContext, useState } from "react"

export const ThemeContext = createContext()

import Uhh from "./Uhh"

function ThemeProvider() {
    const [theme, setTheme] = useState('light')

    return (
        <>
            <ThemeContext.Provider value={{theme, setTheme}}>
                <Uhh />
            </ThemeContext.Provider>
           
        </>
    )
}

export default ThemeProvider