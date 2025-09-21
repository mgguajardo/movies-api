import type { CreateMovieData, Movie } from '../../types/movie.js'
import { createConnection } from './connection.js'

export class MovieRepository {
  static async getAll(): Promise<Movie[]> {
    const connection = await createConnection()
    const [rows] = await connection.execute(`
            SELECT
                BIN_TO_UUID(id) as id,
                title, year, director, duration, poster, rate, user_id, create_at
            FROM movie
            ORDER BY create_at DESC
            `)
    return rows as Movie[]
  }

  static async create(
    movieData: CreateMovieData,
    userId: number
  ): Promise<void> {
    const connection = await createConnection()
    const { title, year, director, duration, poster, rate } = movieData

    await connection.execute(
      'INSERT INTO movie (title, year, director, duration, poster, rate, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, year, director, duration, poster, rate, userId]
    )
  }

  static async getById(id: string): Promise<Movie | null> {
    const connection = await createConnection()
    const [rows] = await connection.execute(
      `
        SELECT
            BIN_TO_UUID(id) as id,
            title, year, director, duration, poster, rate, user_id, create_at
        FROM movie
        WHERE id = UUID_TO_BIN(?)
        `,
      [id]
    )
    const movies = rows as Movie[]
    return movies[0] || null
  }

  static async update(
    id: string,
    movieData: Partial<CreateMovieData>,
    userId: number
  ): Promise<boolean> {
    const connection = await createConnection()

    // Primero verificar que la pelicula existe y pertenece al usuario
    const [existingRows] = await connection.execute(
      'SELECT user_id FROM movie WHERE id = UUID_TO_BIN(?)',
      [id]
    )

    const existingMovies = existingRows as Array<{ user_id: number }>

    if (existingMovies.length === 0) {
      return false // Pelicula no enctrada
    }

    if (existingMovies[0].user_id !== userId) {
      throw new Error('Not authorized to update this movie')
    }

    // Construir la quey dinamicamente solo con los campos que se quieren actualizar
    const fields = []
    const values = []

    if (movieData.title) {
      fields.push('title = ?')
      values.push(movieData.title)
    }
    if (movieData.year) {
      fields.push('year = ?')
      values.push(movieData.year)
    }
    if (movieData.director) {
      fields.push('director = ?')
      values.push(movieData.director)
    }
    if (movieData.duration) {
      fields.push('duration = ?')
      values.push(movieData.duration)
    }
    if (movieData.poster) {
      fields.push('poster = ?')
      values.push(movieData.poster)
    }
    if (movieData.rate !== undefined) {
      fields.push('rate = ?')
      values.push(movieData.rate)
    }

    if (fields.length === 0) {
      return true // No hay nada que actualizar
    }

    // Agregar el ID al final de los valores
    values.push(id)

    const query = `UPDATE movie SET ${fields.join(', ')} WHERE id = UUID_TO_BIN(?)`

    await connection.execute(query, values)
    return true
  }

  static async delete(id: string, userId: number): Promise<boolean> {
    const connection = await createConnection()

    // Primero verificar que la pelicula existe y pertenece al usuario
    const [existingRows] = await connection.execute(
      'SELECT user_id FROM movie WHERE id = UUID_TO_BIN(?)',
      [id]
    )

    const existingMovies = existingRows as Array<{ user_id: number }>

    if (existingMovies.length === 0) {
      return false
    }

    if (existingMovies[0].user_id !== userId) {
      throw new Error('Not authorized to delete this movie')
    }

    // Eliminar la pelicula
    await connection.execute('DELETE FROM movie WHERE id = UUID_TO_BIN(?)', [
      id,
    ])
    return true
  }
}
