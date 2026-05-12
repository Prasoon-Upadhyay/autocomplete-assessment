import type { IUser } from "./user.types"

interface UserProps {
    user: IUser,
}

const User = ({
    user,
}: UserProps) => {
    return (
        <section className="user-card">
            <img
                className="user-card__avatar"
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
            />
            <h2>{user.firstName} {user.lastName}</h2>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Age: {user.age}</p>
        </section>
    )
}

export default User
