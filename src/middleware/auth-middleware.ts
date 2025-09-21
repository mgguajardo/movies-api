import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

import { SECRET_JWT_KEY } from '../config'
import { JWTPayload } from '../types/user'

// Middleware que verifica si hay token valido y lo agrega a req.user
export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies.access_token

  if (token) {
    try {
      const decoded = jwt.verify(token, SECRET_JWT_KEY) as JWTPayload
      req.user = decoded
    } catch {
      req.user = undefined
    }
  } else {
    req.user = undefined
  }

  next()
}

// Middleware que REQUIERE autenticacion (bloquea si no hay user)
export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) {
    res.status(401).json({
      succes: false,
      error: 'Authentication required',
    })
    return
  }
  next()
}

// Middleware que REQUIERE autenticacion y redirige (para vistas HTML)
export const requireAuthView = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) {
    res.status(401).redirect('/login')
    return
  }
  next()
}
