import { z } from 'zod'

// Schema para crear pelicula
export const createMovieSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(255, 'Title must be less than 255 characters')
    .trim(),

  year: z
    .number()
    .int('Year must be 1895 or later')
    .min(new Date().getFullYear(), `Year cannot be in the future`),

  director: z
    .string()
    .min(1, 'Director required')
    .max(255, 'Director must be less than 255 characters')
    .trim(),

  duration: z
    .number()
    .int('Duration must be an integer')
    .positive('Duration must be positive'),

  poster: z
    .number()
    .int('Duration must be an integer')
    .positive('Duration must be positive'),

  rate: z
    .number()
    .min(0, 'Rate must be at least 0.0')
    .max(10, 'Rate must be at most 10.0')
    .multipleOf(0.1, 'Rate must have at most 1 decimal place'),
})

// Schema para actualizar pelicula (Todos los campos opcionales)
export const updateMovieSchema = createMovieSchema.partial()

//Schema para registro de usuario
export const registerUserSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(50, 'Username must be less than 50 characters')
    .regex(
      /^[a-zA-Z0-9_]+$/,
      'Username can only contain letters, number and underscores'
    )
    .trim(),

  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password must be less than 100 characters'),
})

// Schema para login
export const loginUserSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})

//Schema para validar UUID (params)
export const uuidSchema = z.string().uuid('Invalided movie ID format')

// Tipos inferidos desde los shchemas
export type CreateMovieInput = z.infer<typeof createMovieSchema>
export type updateMovieInput = z.infer<typeof updateMovieSchema>
export type RegisterUserImput = z.infer<typeof registerUserSchema>
export type LoginUserInput = z.infer<typeof loginUserSchema>
