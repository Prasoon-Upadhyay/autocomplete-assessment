import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useCallback } from "react"
import type { IUser } from "../components/user/user.types"

interface IUserSearchResponse {
    users: IUser[]
    total: number
    skip: number
    limit: number
}

export const useUserData = (query: string) => {
    const searchQuery = query.trim()

    const searchUsers = useCallback(async () : Promise<IUserSearchResponse> => {
        const url = `${import.meta.env.VITE_DUMMY_JSON_URL}?q=${searchQuery}`
        const response = await axios.get(url)

        return response.data
        
    }, [searchQuery])

    return useQuery({
        queryFn: searchUsers,
        queryKey: ['users', searchQuery],
        enabled: Boolean(searchQuery),
    })

}
