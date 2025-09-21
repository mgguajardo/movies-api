import bcrypt from 'bcrypt'
import { User } from '../../types/user.js'
import { createConnection } from './connection.js'

export class UserRepository {
  static async create({
    username,
    password,
  }: {
    username: string
    password: string
  }): Promise<void> {
    if (!username || !password) {
      throw new Error('Username and password are required')
    }
    if (username.length < 3) {
      throw new Error('Username must be at least 3 characters')
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters')
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const connection = await createConnection()
    await connection.execute(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashedPassword]
    )
  }

  static async login({
    username,
    password,
  }: {
    username: string
    password: string
  }): Promise<User | null> {
    const connection = await createConnection()
    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    )
    const users = rows as User[]
    const user = users[0]

    if (!user) return null

    const isValid = await bcrypt.compare(password, user.password)
    return isValid ? user : null
  }
}
