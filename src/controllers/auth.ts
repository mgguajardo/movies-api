import { Request, Response } from 'express'
import jwt from 'jsonwebtoken'

import { SECRET_JWT_KEY } from '../config'
import { UserRepository } from '../database/repositories/user-repository'

export class AuthController {
  static async login(req: Request, res: Response): Promise<void> {
    const { username, password } = req.body

    try {
      const user = await UserRepository.login({ username, password })

      if (!user) {
        res.status(404).json({
          succes: false,
          error: 'Invalid credentials',
        })
        return
      }

      //Crear token despues de validar
      const token = jwt.sign(
        { id: user.id, username: user.username },
        SECRET_JWT_KEY,
        { expiresIn: '1h' }
      )

      res
        .cookie('access_token', token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 1000 * 60 * 60, // 1 hora
        })
        .json({
          success: true,
          message: 'login successful',
          token,
          user: { id: user.id, username: user.username },
        })
    } catch (error) {
      console.error('Login error: ', error)
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }

  static async register(req: Request, res: Response): Promise<void> {
    const { username, password } = req.body

    try {
      const id = await UserRepository.create({ username, password })
      res.status(201).json({
        success: true,
        message: 'User created successfully',
        user: { id, username },
      })
    } catch (error) {
      console.error('Register error:', error)
      res.status(400).json({
        success: false,
        error: 'Failed to create user',
      })
    }
  }
  static logout(req: Request, res: Response): void {
    res.clearCookie('access_token').json({
      success: true,
      error: 'Logged out successfully',
    })
  }
}
