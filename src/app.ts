import cookieParser from 'cookie-parser'
import express, { Request, Response } from 'express'
import { z } from 'zod'
import {
  validateBody,
  validateParams,
} from './middleware/validation-middleware'
import {
  createMovieSchema,
  updateMovieSchema,
  registerUserSchema,
  loginUserSchema,
  uuidSchema,
} from './validation/schema'

import {
  verifyToken,
  requireAuth,
  requireAuthView,
} from './middleware/auth-middleware'
import { AuthController } from './controllers/auth'
import { MovieController } from './controllers/movie'

declare global {
  namespace Express {
    interface Request {
      user?: { id: number; username: string }
    }
  }
}

const app = express()

// configuracion
app.set('view engine', 'ejs')
app.set('views', './src/views')

// Middlewares
app.use(express.json())
app.use(cookieParser())
app.use(verifyToken)

// Rutas de vistas
app.get('/', (req: Request, res: Response) => {
  res.render('index', { user: req.user })
})

app.get('/protected', requireAuthView, (req: Request, res: Response) => {
  res.render('protected', { user: req.user })
})

// Rutas API - Auth
app.post('/login', validateBody(loginUserSchema), AuthController.login)
app.post('/register', validateBody(registerUserSchema), AuthController.register)
app.post('/logout', AuthController.logout)

// Rutas API - Movies
app.get('/api/movies', MovieController.getAll)
app.get(
  '/api/movies/:id',
  validateParams(z.object({ id: uuidSchema })),
  MovieController.getById
)
app.post('/api/movies', validateBody(createMovieSchema), MovieController.create)
app.put(
  '/api/movies/:id',
  validateParams(z.object({ id: uuidSchema })),
  validateBody(updateMovieSchema),
  MovieController.update
)
app.delete(
  '/api/movies/:id',
  validateParams(z.object({ id: uuidSchema })),
  MovieController.delete
)

export default app
