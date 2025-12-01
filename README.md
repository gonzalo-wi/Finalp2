# Proyecto Final - API de Corredores

## Descripción
API REST para gestionar corredores y detectar alertas de proximidad entre ellos usando la fórmula de Haversine.

## Tecnologías Utilizadas
- Node.js
- Express.js
- Almacenamiento en memoria (Array)

## Configuración

### Instalación
```bash
npm install
```

### Variables de Entorno
Crear un archivo `.env` en la raíz del proyecto:
```env
PORT=8080
```

### Ejecutar el Proyecto
```bash
npm start          # Producción
npm run dev        # Desarrollo (con watch mode)
```

## Endpoints Disponibles

### POST /api/corredores
Crear o actualizar un corredor y verificar alertas de proximidad.

**Request Body:**
```json
{
  "id": "COR123",
  "latitud": -34.6037,
  "longitud": -58.3816
}
```

**Validaciones:**
- `id`: Debe comenzar con "COR" seguido de 3 caracteres alfanuméricos (ejemplo: COR123, CORA1B)
- `latitud`: Número entre -90 y 90
- `longitud`: Número entre -180 y 180

**Response (201 Created / 200 OK):**
```json
{
  "success": true,
  "message": "Corredor creado",
  "data": {
    "id": "COR123",
    "latitud": -34.6037,
    "longitud": -58.3816,
    "createdAt": "2025-12-01T22:30:00.000Z",
    "updatedAt": "2025-12-01T22:30:00.000Z"
  },
  "alertas": ["COR456", "COR789"]
}
```

**Alertas:** Retorna un array con los IDs de corredores que están a menos de 50 metros de distancia.

### GET /api/corredores
Listar todos los corredores registrados.

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Corredores obtenidos exitosamente",
  "count": 3,
  "data": [
    {
      "id": "COR123",
      "latitud": -34.6037,
      "longitud": -58.3816,
      "createdAt": "2025-12-01T22:30:00.000Z",
      "updatedAt": "2025-12-01T22:30:00.000Z"
    }
  ]
}
```

## Arquitectura del Proyecto

### Estructura de Carpetas
```
src/
├── app.js                    # Configuración de Express
├── connection/               # Configuración de base de datos (preparada pero no utilizada)
├── constants/                # Constantes y mensajes
│   ├── config/
│   └── messages/
├── controller/               # Controladores (manejo de request/response)
├── midlewares/               # Middlewares (validaciones, errores, logger)
│   ├── errors/
│   └── validations/
├── model/                    # Modelos de Sequelize (preparados pero no utilizados)
├── repository/               # Capa de acceso a datos (implementación en memoria)
├── routes/                   # Definición de rutas
├── service/                  # Lógica de negocio
└── utils/                    # Utilidades (cálculo GPS Haversine)
```

### Patrón de Arquitectura
El proyecto implementa una **arquitectura en capas** con **inyección de dependencias**:

```
Routes → Controller → Service → Repository
```

**Ventajas:**
- Separación de responsabilidades
- Código testeable
- Fácil cambio entre implementaciones (memoria ↔ base de datos)

## Almacenamiento

### Implementación Actual: Memoria (Array)
Los datos se almacenan en memoria usando un array. Los datos persisten mientras el servidor esté en ejecución y se pierden al reiniciarlo.

**Ubicación:** `src/repository/corredorRepository.js`

### Configuración MySQL (Preparada)
El proyecto incluye toda la configuración para usar MySQL con Sequelize, pero actualmente **no está en uso**.

**Archivos preparados:**
- `src/connection/connection.js` - Conexión a MySQL
- `src/model/corredor.js` - Modelo Sequelize
- `src/constants/config/db.js` - Configuración de base de datos

**Variables de entorno necesarias (si se quisiera activar MySQL):**
```env
DB_NAME=finalp2db
DB_USER=root
DB_PASSWORD=tu_password
DB_HOST=localhost
DB_PORT=3306
```

### Cambiar a MySQL
Para cambiar de memoria a MySQL, solo modificar `src/routes/corredorRoutes.js`:

```javascript
// Cambiar:
import corredorRepository from '../repository/corredorRepository.js';

// Por:
import Corredor from '../model/corredor.js';

// Y:
const corredorService = createCorredorService(corredorRepository);

// Por:
const corredorService = createCorredorService(Corredor);
```

También descomentar la sincronización en `src/app.js`:
```javascript
await connection.sync({ alter: false });
```

## Validaciones y Manejo de Errores

### Validaciones Implementadas
- Campos requeridos
- Formato de ID (COR + 3 alfanuméricos)
- Rangos numéricos de latitud/longitud
- Sanitización de inputs
- Validación a nivel de modelo (Sequelize)

### Manejo de Errores
- Middleware centralizado de errores
- Clases de errores personalizadas (BadRequestError, ValidationError, etc.)
- Manejo automático de errores asíncronos con `asyncHandler`
- Respuestas consistentes con formato JSON

## Características Destacadas

✅ **Inyección de Dependencias:** Código desacoplado y testeable  
✅ **Arquitectura en Capas:** Separación clara de responsabilidades  
✅ **Código Limpio:** Mensajes centralizados en constantes  
✅ **Validaciones Robustas:** Múltiples capas de validación  
✅ **Alertas de Proximidad:** Cálculo GPS con fórmula de Haversine  
✅ **Preparado para MySQL:** Fácil migración a base de datos

## Nota Importante
**El proyecto actualmente usa almacenamiento en memoria.** La configuración de MySQL se dejó preparada porque ya estaba implementada, pero no está activa. Esto permite una fácil migración a base de datos en el futuro sin cambios significativos en el código.
