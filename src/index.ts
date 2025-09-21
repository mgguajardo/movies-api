import cookieParser from 'cookie-parser'
import express, { Request, Response } from 'express'
import { requireAuthView, verifyToken } from './middleware/auth-middleware'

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

app.set('view engine', 'ejs')
app.set('views', './src/views')

app.use(express.json())
app.use(cookieParser())

const PORT = process.env.PORT ?? 3000

app.use(verifyToken)

app.get('/', (req: Request, res: Response) => {
  res.render('index', { user: req.user })
})

app.post('/login', AuthController.login)

app.post('/register', AuthController.register)

app.post('/logout', AuthController.logout)

app.get('/protected', requireAuthView, (req: Request, res: Response) => {
  res.render('protected', { user: req.user })
})

// Publico - Ver todas las peliculas
app.get('/api/movies', MovieController.getAll)

// Progido - Crear pelicula
app.post('/api/movies', MovieController.create)

// Editar pelicula
app.put('/api/movies/:id', MovieController.update)

// Eliminar pelicula
app.delete('/api/movies/:id', MovieController.delete)

// Publico - ver pelicula especifica
app.get('/api/movies/:id', MovieController.getById)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
