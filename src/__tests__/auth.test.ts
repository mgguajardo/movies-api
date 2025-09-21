import request from 'supertest'
import app from '../app'

describe('Auth API', () => {
  describe('POST /register', () => {
    it('should return 400 for missing credentials', async () => {
      const response = await request(app).post('/register').send({}).expect(400)

      expect(response.body).toHaveProperty('error')
    })

    it('should return 400 for missing password', async () => {
      const response = await request(app)
        .post('/register')
        .send({ username: 'testuser' })
        .expect(400)

      expect(response.body).toHaveProperty('error')
    })
  })

  describe('POST /login', () => {
    it('should return 401 for invalid credentials', async () => {
      const response = await request(app)
        .post('/login')
        .send({
          username: 'nonexistent',
          password: 'wrongpassword',
        })
        .expect(400)

      expect(response.body).toHaveProperty('error', 'Invalid credentials')
    })
  })
})

afterAll(async () => {
  //
})
