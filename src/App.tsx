// import { useState } from 'react'

import { useState } from "react";
import Search from "./app/components/search/search.component";
import { useUserData } from "./app/data/user.data";
import User from "./app/components/user/user.component";
import type { IUser } from "./app/components/user/user.types";
import { useDebounce } from "./app/hooks/use-debounce";

function App() {

  const [search, setSearch] = useState<string>("")
  const [currentUser, setCurrentUser] = useState<IUser | null>(null)
  const debouncedSearch = useDebounce(search, 500)

  const { data: users, isLoading, isError } = useUserData(debouncedSearch)
  
  return (
    <main className="app">
      <Search
        users={users?.users || []}
        search={search}
        setSearch={setSearch}
        onSelect={setCurrentUser}
        isLoading={isLoading}
        isError={isError}
      />
      {currentUser && <User
        user={currentUser}
      />}
    </main>
  )
}

export default App
