import type { IUser } from "./user.types"

const UserRow = ({
    user,
    onSelect,
}: {
    user: IUser
    onSelect: React.Dispatch<React.SetStateAction<IUser | null>>
}) => {
  return (
    <button title={user.firstName} className="user-row" type="button" onClick={() => onSelect(user)}>
      <img className="user-row__avatar" src={user.image} alt={`${user.firstName} ${user.lastName}`} />
      <span>
        {user.firstName} {user.lastName}
      </span>
    </button>
  )
}

export default UserRow
