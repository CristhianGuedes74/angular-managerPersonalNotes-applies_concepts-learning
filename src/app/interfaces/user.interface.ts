export interface User{
  id: number,
  username: string
  email: string
  // password: string
  roles: string[]
  token?: string
}

export interface AuthResponse{
  success: boolean
  message?: string,
  user?: User
}

export interface AuthLoginRequest{
  username: string
  password: string
}

export interface AuthRegisterRequest{
  username: string
  email: string 
  password: string
}
