export interface User {
  id: number
  username: string
  password: string
}

export interface JWTPayload {
  id: number
  username: string
}
