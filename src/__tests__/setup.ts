// Configuracion global para los tests
beforeAll(async () => {
  // Aqui agregar setup de base de datos de prueba si es necesario
})

afterAll(async () => {
  await new Promise(resolve => setTimeout(resolve, 100))
})
