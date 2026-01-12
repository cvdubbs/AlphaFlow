import axios from 'axios'
import { User, UserCreate } from '../types/user'

const API_BASE_URL = 'http://localhost:8000/api/v1'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get<User[]>('/users/')
  return response.data
}

export const getUser = async (id: number): Promise<User> => {
  const response = await api.get<User>(`/users/${id}`)
  return response.data
}

export const createUser = async (user: UserCreate): Promise<User> => {
  const response = await api.post<User>('/users/', user)
  return response.data
}

export default api
