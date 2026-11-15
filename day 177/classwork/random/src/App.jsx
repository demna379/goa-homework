// დავალება 1 — useCallback
// შექმენი React კომპონენტი Counter.
// 1. გამოიყენე useState, რომ შეინახო რიცხვი(count = 0).
// 2. შექმენი increase ფუნქცია useCallback - ის გამოყენებით.
// 3. ფუნქციამ უნდა გაზარდოს count 1 - ით.
// 4. დაამატე ორი ღილაკი:
// - Increase — ზრდის რიცხვს.
//    - Reset — აბრუნებს რიცხვს 0 - ზე.
// 5. useCallback - ში სწორად მიუთითე dependencies.

import { useCallback, useState } from "react"

function App() {
  const [count, setCount] = useState(0)

  const increase = useCallback(() => {
    setCount(count => count + 1)
  },[])
  return (
    <>
      <h1>{count}</h1>
      <button onClick={increase}>increase</button>
      <button onClick={() => {setCount(0)}}>reset</button>
    </>
  )
}

export default App
