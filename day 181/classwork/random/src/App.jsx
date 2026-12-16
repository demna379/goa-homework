// დავალება — User Details
// შექმენი React აპლიკაცია useParams() - ის გამოყენებით.
// - შექმენი 5 მომხმარებლის მასივი(id, name, age).
// - შექმენი Route / user /: id.
// - useParams() - ით წამოიღე id.
// - find() - ით მოძებნე შესაბამისი მომხმარებელი.
// - გამოიტანე მისი სახელი და ასაკი.
// - თუ მომხმარებელი ვერ მოიძებნა, გამოიტანე User not found.
// - მთავარ გვერდზე მომხმარებლების სია შექმენი Link - ებით.

import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import User from "./components/User";

const users = [
  { id: 1, name: "Giorgi", age: 20 },
  { id: 2, name: "Nika", age: 25 },
  { id: 3, name: "Tornike", age: 12 },
  { id: 4, name: "Luka", age: 22 },
  { id: 5, name: "Saba", age: 30 }
];

function Home() {
  return (
    <div>
      <h1>Users List</h1>

      {users.map((user) => (
        <p key={user.id}>
          <Link to={`/user/${user.id}`}>
            {user.name}
          </Link>
        </p>
      ))}
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<User users={users} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App