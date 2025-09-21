import { Request, Response } from 'express'
import { MovieRepository } from '../database/repositories/movie-repository'

export class MovieController {
  static async getAll(req: Request, res: Response): Promise<void> {
    try {
      const movies = await MovieRepository.getAll()
      res.json({
        success: true,
        data: movies,
        count: movies.length,
      })
    } catch (error) {
      console.error('Error getting movies:', error)
      res.status(500).json({
        success: false,
        error: 'Failed to get movies',
      })
    }
  }

  static async getById(req: Request, res: Response): Promise<void> {
    const { id } = req.params

    try {
      const movie = await MovieRepository.getById(id)

      if (!movie) {
        res.status(404).json({
          success: false,
          error: 'Movie not found',
        })
        return
      }
      res.json({
        success: true,
        data: movie,
      })
    } catch (error) {
      console.error('Error getting movie:', error)
      res.status(500).json({
        success: false,
        error: 'Failed to get movie',
      })
    }
  }

  static async create(req: Request, res: Response): Promise<void> {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Authentication required',
      })
      return
    }
    // Las validaciones las maneja el middleware de Zod
    // req.body ya esta validado y transformado cuando llega aqui

    try {
      const movieId = await MovieRepository.create(req.body, req.user.id)
      res.status(201).json({
        success: true,
        message: 'Movie created successfully',
        data: { id: movieId, ...req.body },
      })
    } catch (error) {
      console.error('Error creating movie:', error)
      res.status(400).json({
        success: false,
        error: 'Failed to create movie',
      })
    }
  }

  static async update(req: Request, res: Response): Promise<void> {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Authentication required',
      })
      return
    }

    const { id } = req.params

    try {
      const success = await MovieRepository.update(id, req.body, req.user.id)

      if (!success) {
        res.status(404).json({
          success: false,
          error: 'Movie not found or you are not authorized to update it',
        })
        return
      }

      res.json({
        success: true,
        message: 'Movie updated successfully',
      })
    } catch (error) {
      console.error('Error updating movie:', error)
      res.status(400).json({
        success: false,
        error: 'Failed to update movie',
      })
    }
  }

  static async delete(req: Request, res: Response): Promise<void> {
    if (!req.user) {
      res.status(401).json({
        succes: false,
        error: 'Authentication required',
      })
      return
    }

    const { id } = req.params

    try {
      const success = await MovieRepository.delete(id, req.user.id)

      if (!success) {
        res.status(404).json({
          succes: false,
          error: 'Movie not found or you are not authorized to delete it',
        })
        return
      }

      res.json({
        succes: true,
        message: 'Movie deleted successfully',
      })
    } catch (error) {
      console.error('Error deleting movie:', error)
      res.status(400).json({
        success: false,
        error: 'Failed to delete movie',
      })
    }
  }
}
