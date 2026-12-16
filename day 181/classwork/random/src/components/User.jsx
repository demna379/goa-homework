import { useParams } from "react-router-dom"

function User({ users }) {
    const { id } = useParams()

    const user = users.find((user) => user.id === Number(id))

    if (user === false) {
        return <h1>User not found</h1>
    }

    return (
        <div>
            <h1>Name: {user.name}</h1>
            <h2>Age: {user.age}</h2>
        </div>
    )
}

export default User