// დავალება 2 — useCallback
// შექმენი კომპონენტი Message.
// 1. გამოიყენე useState, რომ შეინახო ტექსტი(message = "Hello").
// 2. შექმენი ფუნქცია changeMessage useCallback - ის გამოყენებით.
// 3. ფუნქციამ უნდა შეცვალოს ტექსტი "Hello" - დან "Welcome!" - ზე.
// 4. დაამატე ორი ღილაკი:
// - Change Message — ცვლის ტექსტს.
//    - Reset — აბრუნებს საწყის ტექსტს "Hello" - ზე.
// 5. სწორად მიუთითე dependencies.
// არ გამოიყენო სხვა ჰუკები, მხოლოდ useState და useCallback.

import { useCallback, useState } from "react"

function App() {
  const [text, setText] = useState('Hello')
  const changeMessage = useCallback(() => {
    setText('Welcome!')
  }, [])
  const Reset = useCallback(() => {
    setText('Hello')
  },[])

  return (
    <>
      <h1>{text}</h1>
      <button onClick={changeMessage}>Change Message</button>
      <button onClick={Reset}>Reset</button>
    </>
  )
}

export default App
