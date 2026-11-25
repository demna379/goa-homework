// 1. პარაგრაფის ტექსტის შეცვლა

import { useRef } from "react"

// შექმენი < p > და < button >.

// < p > -ს მიაბი ref
// ღილაკზე დაჭერისას პარაგრაფის ტექსტი შეიცვალოს:
// Hello World → Text changed!


// 2. ელემენტის დამალვა / გამოჩენა

// შექმენი < div > და ორი ღილაკი:

// Hide
// Show

// useRef - ის საშუალებით:
// Hide - ზე დაჭერისას div გაქრეს
// Show - ზე დაჭერისას ისევ გამოჩნდეს


// 3. Input - ის გასუფთავება

// შექმენი:

// <input>
//   Clear ღილაკი

//   მომხმარებელმა უნდა შეძლოს ტექსტის ჩაწერა, ხოლო Clear-ზე დაჭერისას input მთლიანად უნდა გასუფთავდეს.

// function App() {
//   const inp = useRef(null)

//   return (
//     <>
//       <p ref={inp}>Hello World</p>
//       <button onClick={() => { inp.current.textContent = 'Text changed'}}>click</button>
//     </>
//   )
// }

// function App() {
//   const div = useRef(null)
//   return (
//     <>
//       <div ref={div} style={{
//         width: "50px",
//         height: "50px",
//         backgroundColor: "black",
//       }}></div>
//       <button onClick={() => {div.current.style.display = 'none'}}>hide</button>
//       <button onClick={() => {div.current.style.display = 'block'}}>show</button>
//     </>
//   )
// }

// function App() {
//   const inp = useRef(null)

//   return (
//     <>
//       <input ref={inp} type="text" name="" id="" />
//       <button onClick={() => {inp.current.value = ''}}>Clear</button>
//     </>
//   )
// }


export default App
