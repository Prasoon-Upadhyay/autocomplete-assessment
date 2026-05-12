import UserRow from '../user/user-row.component';
import type { IUser } from '../user/user.types';
import'./search.css'

interface SearchProps {
  search: string
  setSearch: React.Dispatch<React.SetStateAction<string>>
  onSelect: React.Dispatch<React.SetStateAction<IUser | null>>
  users: IUser[]
  isLoading: boolean
  isError: boolean
}

const Search = ({
 search,
 setSearch,
 onSelect,
 users,
 isLoading,
 isError,
}: SearchProps) => {
  const hasSearch = search.trim().length > 0
  
  return (
    <section className='search'>
      <input
        id='user-search'
        className='search__input'
        title='Search Bar'
        placeholder='Search by name, email, or username'
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          onSelect(null)
        }}
      />

      <div className='autocomplete' role='listbox' aria-label='User suggestions'>
        {!hasSearch && (
          <></>
        )}

        {hasSearch && isLoading && (
          <div className='autocomplete__message'>Searching users...</div>
        )}

        {hasSearch && isError && (
          <div className='autocomplete__message autocomplete__message--error'>
            Could not load users. Please try again.
          </div>
        )}

        {hasSearch && !isLoading && !isError && users.length === 0 && (
          <div className='autocomplete__message'>No users found.</div>
        )}

        {hasSearch && !isLoading && !isError && users.map(user =>
          <UserRow key={user.id} user={user} onSelect={onSelect} />
        )}
      </div>

    </section>
  )
}

export default Search;
