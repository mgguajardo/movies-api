import { Request, Response, NextFunction } from 'express'
import { Next } from 'mysql2/typings/mysql/lib/parsers/typeCast'
import { ZodSchema, ZodError, success } from 'zod'

// Middleware generico para validar body
export const validateBody = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validar y transformar los datos
      req.body = schema.parse(req.body)
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.issues.map(err => ({
          field: err.path.join('.'),
          message: err.message,
        }))

        res.status(400).json({
          succes: false,
          error: 'Validation failed',
          details: errors,
        })
        return
      }

      res.status(400).json({
        success: false,
        error: 'Invalid request data',
      })
    }
  }
}

// Middleware para validar parametros de URL
export const validateParams = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.params)
      next()
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.issues.map(err => ({
          field: err.path.join('.'),
          message: err.message,
        }))

        res.status(400).json({
          success: false,
          error: 'Invalid URL parameters',
          details: errors,
        })
        return
      }

      res.status(400).json({
        succes: false,
        error: 'Invalid request parameters',
      })
    }
  }
}
