import mysql from 'mysql2/promise'

export const createConnection = async () => {
  return await mysql.createConnection({
    host: 'localhost',
    user: 'dev_user',
    password: 'dev_password',
    database: 'auth_app',
  })
}
