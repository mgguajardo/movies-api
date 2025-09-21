# Movie API

REST API para gestión de películas con autenticación JWT y operaciones CRUD protegidas. Construida con Node.js, TypeScript, Express y MySQL.

## Características

- **Autenticación JWT**: Sistema seguro de login/registro con cookies HTTPOnly
- **CRUD Completo**: Crear, leer, actualizar y eliminar películas
- **Autorización por Usuario**: Solo el creador puede editar/eliminar sus películas
- **Validaciones Robustas**: Validación de datos con Zod y mensajes específicos
- **Base de Datos Relacional**: MySQL con UUIDs y relaciones con usuarios
- **Testing**: Suite de tests con Jest y Supertest
- **TypeScript**: Código tipado para mayor confiabilidad

## Tecnologías

- **Backend**: Node.js, TypeScript, Express
- **Base de Datos**: MySQL
- **Autenticación**: JWT, bcrypt
- **Validaciones**: Zod
- **Testing**: Jest, Supertest
- **Herramientas**: Docker, ESLint, Prettier

## Instalación

### Prerrequisitos

- Node.js 18+
- Docker y Docker Compose
- pnpm

### Configuración

1. **Clonar el repositorio**

   ```bash
   git clone https://github.com/tuusuario/movie-api-node.git
   cd movie-api-node
   ```

2. **Instalar dependencias**

   ```bash
   pnpm install
   ```

3. **Configurar variables de entorno**

   ```bash
   cp .env.example .env
   # Editar .env con tus valores
   ```

4. **Levantar base de datos**

   ```bash
   docker-compose up -d
   ```

5. **Ejecutar migraciones/setup de BD**
   - Importar el schema SQL desde `database/schema.sql`

6. **Ejecutar en desarrollo**
   ```bash
   pnpm dev
   ```

## Uso

### Endpoints de Autenticación

- `POST /register` - Registrar usuario
- `POST /login` - Iniciar sesión
- `POST /logout` - Cerrar sesión

### Endpoints de Películas

- `GET /api/movies` - Listar todas las películas
- `GET /api/movies/:id` - Obtener película por ID
- `POST /api/movies` - Crear película (requiere auth)
- `PUT /api/movies/:id` - Actualizar película (solo el creador)
- `DELETE /api/movies/:id` - Eliminar película (solo el creador)

### Ejemplo de Datos

**Crear película**:

```json
{
  "title": "The Matrix",
  "year": 1999,
  "director": "Wachowski Sisters",
  "duration": 136,
  "poster": "https://example.com/poster.jpg",
  "rate": 8.7
}
```

## Testing

```bash
# Ejecutar tests
pnpm test

# Tests en modo watch
pnpm test:watch

# Coverage
pnpm test:coverage
```

## Scripts Disponibles

- `pnpm dev` - Servidor de desarrollo
- `pnpm build` - Compilar TypeScript
- `pnpm start` - Ejecutar versión compilada
- `pnpm test` - Ejecutar tests
- `pnpm lint` - Revisar código con ESLint
- `pnpm format` - Formatear con Prettier

## Arquitectura

```
src/
├── controllers/       # Lógica de endpoints
├── middlewares/       # Middleware personalizado
├── database/
│   └── repositories/  # Acceso a datos
├── validation/        # Schemas de Zod
├── types/            # Tipos TypeScript
└── __tests__/        # Suite de tests
```

## Contribuir

1. Fork del proyecto
2. Crear feature branch (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## Licencia

MIT License - ver [LICENSE](LICENSE) para más detalles.

---

**Desarrollado con TypeScript y buenas prácticas de desarrollo.**
