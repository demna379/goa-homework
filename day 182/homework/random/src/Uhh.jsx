import { useContext } from "react"
import { ThemeContext } from "./ThemeProvidor"

function Uhh() {

    const {theme, setTheme} = useContext(ThemeContext)

    const flip = () => {
        if (theme == 'light') {
            setTheme('dark')
            document.body.style.backgroundColor = 'black'
            document.body.style.color = 'white'
        } else {
            setTheme('light')
            document.body.style.backgroundColor = 'white'
            document.body.style.color = 'black'
        }
    }

    return (
        <>
            <h1>hello, {theme} yagami</h1>
            <button onClick={flip}>switch theme</button>
        </>
    )
}

export default Uhh