import request from 'supertest'
import app from '../app'

describe('Movies API', () => {
  describe('GET /api/movies', () => {
    it('should return all movies', async () => {
      const response = await request(app).get('/api/movies').expect(200)

      expect(response.body).toHaveProperty('success', true)
      expect(response.body).toHaveProperty('data')
      expect(Array.isArray(response.body.data)).toBe(true)
    })
  })

  describe('GET /api/movies/:id', () => {
    it('should return 404 for non-existen movie', async () => {
      const fakeId = '123e4567-e89b-12d3-a456-426614174000'

      const response = await request(app)
        .get(`/api/movies/${fakeId}`)
        .expect(404)

      expect(response.body).toHaveProperty('success', false)
      expect(response.body).toHaveProperty('error', 'Movie not found')
    })
  })
  describe('POST /api/movies', () => {
    it('should return 401 when not authenticated', async () => {
      // Primero crear un usuario y obtener token, pero por ahora probamos sin auth
      const incompleteMovie = {
        year: 2024,
        // Falta title y director
      }

      const response = await request(app)
        .post('/api/movies')
        .send(incompleteMovie)
        .expect(401) // Por ahora sera 401 por que no hay auth

      expect(response.body).toHaveProperty('success', false)
    })
  })
})
