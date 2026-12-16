// დავალება — Dark Mode Context 🌙
// შექმენი React აპლიკაცია createContext() და useContext() - ის გამოყენებით.

//   მოთხოვნები:
// 1. შექმენი ThemeContext createContext() - ით.
// 2. შექმენი ThemeProvider კომპონენტი.
// 3. შეინახე theme state - ში(light ან dark).
// 4. გამოიყენე useContext() სხვა კომპონენტში.
// 5. შექმენი ღილაკი Toggle Theme.
// 6. ღილაკზე დაჭერისას შეიცვალოს თემა.
// 7. Light რეჟიმში:
// - Background: თეთრი
//   - Text: შავი
// 8. Dark რეჟიმში:
// - Background: შავი
//   - Text: თეთრი

import ThemeProvider from "./ThemeProvidor"

function App() {

  return (
    <>
      <ThemeProvider/>
    </>
  )
}

export default App
