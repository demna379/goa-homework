// შექმენით ერთი სთეითი number, setNumbers, შიგნით შეინახეთ 10 ცალი რიცხვი(სია)

// შექმენით ფუნქცია რომელიც გამოითვლის ან რიცხვების ნამრავლს(useMemo) და იქნება numbers state ზე დამოკიდებული

// დაამატეთ ღილაკი რომელიც ჩაამატებს 1 რენდომულ რიცხვს სიაში

// ასევე ქვემოთ შექმენით counter

// კომენტარებით ახსენით რატოა კარგი useMemo ს გამოყენება და რატო არ სრულდება გამოთვლის ფუნქცია ახლიდან სხვა state ის შეცვლაზე number ის გარდა

// import { useState, useMemo } from "react"

// function App() {
//   const [number, setNumbers] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
//   const theSomething = () => {
//     const idk = number.reduce((a, b) => a * b, 1)
//     console.log(idk)
//     return idk
//   }

//   const [count, setCount] = useState(0)

//   const memo = useMemo(theSomething,[number])

//   return (
//     <>
//       <button onClick={() => { setNumbers([...number, Math.floor(Math.random() * 10) + 1]) }}>add random number from 1,421324123 ** 10**(-421) to 1412213123124 * 10**42213124123124123123124</button> 
//       <h1>{count}</h1>
//       <button onClick={() => { setCount(count => count + 1) }}>increase</button>
//       <button onClick={() => { setCount(count => count - 1) }}>decrease</button>
//     </>
//   )
// }




// useMemo aris kargi radgan is inaxavs ragac kalkulacias da ar gaushvebs mag funqcias iqamde sanam ragac statis mnishvneloba ar sheicvleba, romelic uazro kalkulacias ar aketebs



import { useState, useMemo } from "react"


// 1. შექმენით products state, რომელშიც შეინახავთ 5 პროდუქტს.თითოეულ პროდუქტს უნდა ჰქონდეს id, name და price.

// 2. შექმენით ფუნქცია, რომელიც გამოთვლის ყველა პროდუქტის საერთო ფასს(useMemo).

// 3. useMemo დამოკიდებული უნდა იყოს მხოლოდ products state - ზე.

// 4. დაამატეთ ღილაკი Add Product, რომელიც სიაში დაამატებს ახალ პროდუქტს შემთხვევითი სახელითა და ფასით.

// 5. დაამატეთ ღილაკი Remove Product, რომელიც ბოლო პროდუქტს წაშლის.

// 6. შექმენით მეორე state darkMode, რომლის საწყისი მნიშვნელობა იქნება false.

// 7. დაამატეთ ღილაკი, რომელიც ჩართავს და გამორთავს Dark Mode - ს.

// 8. ეკრანზე გამოიტანეთ პროდუქტების სია, თითოეული პროდუქტის ფასი და მათი საერთო ღირებულება.

function App() {
  const [id, setId] = useState(3)
  const [modes, setModes] = useState(false)
  const [text, setText] = useState('dark mode')
  const [products, setProducts] = useState([{ id: 0, name: 'monkey', price: 0 }, { id: 1, name: 'cup', price: 4 }, { id: 2, name: 'plate', price: 5 }])
  const sum = () => {
    let currentSum = 0
    for (let i of products) {
      currentSum += i.price
    }
    console.log(currentSum)
    console.log(products)
  }
  const memo = useMemo(sum,[products])
  return (
    <>
      <h1>products :D</h1>
      <button onClick={() => { setId(id => id + 1); setProducts([...products, { id: id, name: ['cloak', 'jacket', 'monkey', 'a bag'][Math.floor(Math.random() * 4)], price: Math.floor(Math.random() * 20) }]) }}>Add Products</button>
      <button onClick={() => { setId(id => id == 1 ? id - 1 : 0); setProducts(products.toSpliced(-1, 1)) }}>Remove Product</button>
      <button onClick={() => {
        if (modes == false) {
          setModes(true)
          setText('light mode')
          document.body.style.backgroundColor = 'black'
          document.body.style.color = 'white'
        } else {
          setModes(false)
          setText('dark mode')
          document.body.style.backgroundColor = 'white'
          document.body.style.color = 'black'
        }
      }}>dark mode</button>
    </>
  )
}

export default App