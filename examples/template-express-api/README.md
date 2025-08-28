# Express.js API Template for Backstage

Este es un template personalizado para Backstage que crea una API REST completa con Express.js.

## 🎯 Características del Template

### **Funcionalidades Principales**

- ✅ **API REST completa** con Express.js
- ✅ **Testing automatizado** con Jest y Supertest
- ✅ **Containerización** con Docker y Docker Compose
- ✅ **CI/CD pipeline** con GitHub Actions
- ✅ **Documentación automática** con README generado
- ✅ **Configuración de seguridad** con Helmet y CORS
- ✅ **Logging y monitoreo** con Morgan y health checks
- ✅ **Estructura modular** con rutas separadas

### **Parámetros del Template**

- **Información Básica**: Nombre, descripción y versión
- **Configuración de API**: Puerto y ruta base
- **Configuración de Repositorio**: URL de GitHub y rama por defecto
- **Características Opcionales**: Swagger, Docker, CI/CD, Testing

## 🚀 Cómo Usar el Template

### 1. **Acceder al Scaffolder**

- Ve a la sección "Create" en tu portal de Backstage
- Busca "Express.js REST API Template"

### 2. **Completar los Parámetros**

- **Nombre de la API**: Usa solo minúsculas, números y guiones
- **Descripción**: Describe qué hace tu API
- **Puerto**: Puerto donde correrá la API (por defecto 3000)
- **Ruta Base**: Ruta base para todos los endpoints (por defecto /api/v1)
- **Repositorio**: URL de GitHub donde se creará el proyecto

### 3. **Ejecutar el Template**

- Haz clic en "Create" para ejecutar el template
- El sistema creará automáticamente:
  - Repositorio en GitHub
  - Código fuente completo
  - Configuración de Docker
  - Pipeline de CI/CD
  - Tests automatizados

## 📁 Estructura Generada

```
tu-api/
├── src/
│   ├── index.js          # Aplicación principal
│   └── routes/           # Definición de rutas
│       └── items.js      # API de items
├── tests/
│   └── index.test.js     # Suite de tests
├── .github/
│   └── workflows/        # Pipelines de CI/CD
├── Dockerfile            # Configuración de Docker
├── docker-compose.yml    # Docker Compose
├── package.json          # Dependencias y scripts
├── README.md            # Documentación completa
├── .eslintrc.js         # Configuración de ESLint
├── .prettierrc          # Configuración de Prettier
├── jest.config.js       # Configuración de Jest
└── env.example          # Variables de entorno
```

## 🔧 Personalización

### **Modificar el Template**

1. Edita los archivos en `examples/template-express-api/content/`
2. Los archivos usan variables de template como `${{ values.name }}`
3. Modifica `template.yaml` para cambiar parámetros y pasos

### **Agregar Nuevas Funcionalidades**

- **Nuevas rutas**: Agrega archivos en `src/routes/`
- **Middleware personalizado**: Modifica `src/index.js`
- **Tests adicionales**: Crea archivos en `tests/`
- **Configuración de CI/CD**: Modifica `.github/workflows/`

## 🐳 Docker y Despliegue

### **Desarrollo Local**

```bash
npm run docker:compose
```

### **Producción**

```bash
npm run docker:build
npm run docker:run
```

### **Docker Compose**

```bash
docker-compose up -d
```

## 🧪 Testing

### **Ejecutar Tests**

```bash
npm test              # Tests básicos
npm run test:watch    # Modo watch
npm run test:coverage # Con cobertura
```

### **Linting y Formateo**

```bash
npm run lint          # Verificar código
npm run lint:fix      # Corregir automáticamente
npm run format        # Formatear con Prettier
```

## 🚀 CI/CD Pipeline

### **Automatización Incluida**

- **Tests**: Ejecutados en múltiples versiones de Node.js
- **Security**: Auditorías de seguridad y escaneo de vulnerabilidades
- **Build**: Construcción automática de imágenes Docker
- **Deploy**: Despliegue automático a staging y producción

### **Triggers**

- **Push a main**: Test → Build → Deploy a Producción
- **Push a develop**: Test → Build → Deploy a Staging
- **Pull Request**: Test y Security Scan

## 📚 Documentación Generada

El template genera automáticamente:

- **README.md** completo con instrucciones
- **Documentación de API** con endpoints disponibles
- **Guías de instalación** y configuración
- **Ejemplos de uso** y comandos

## 🔒 Seguridad

### **Características de Seguridad**

- **Helmet**: Headers de seguridad HTTP
- **CORS**: Configuración de origen cruzado
- **Validación**: Validación de parámetros de entrada
- **Manejo de errores**: Respuestas de error seguras
- **Usuario no-root**: Docker ejecuta como usuario no-root

## 📊 Monitoreo

### **Health Checks**

- Endpoint `/health` para monitoreo
- Health checks de Docker
- Logging con Morgan
- Métricas listas para integración

## 🤝 Contribuir al Template

### **Mejorar el Template**

1. Modifica los archivos en `content/`
2. Actualiza `template.yaml` si es necesario
3. Prueba el template localmente
4. Envía un pull request

### **Agregar Nuevos Templates**

1. Crea un nuevo directorio en `examples/`
2. Sigue la estructura del template existente
3. Agrega la ubicación en `app-config.yaml`
4. Documenta el nuevo template

---

## 📝 Notas Importantes

- **Variables de Entorno**: Copia `env.example` a `.env` y configura
- **GitHub Token**: Necesitas un token de GitHub para crear repositorios
- **Puertos**: Asegúrate de que el puerto elegido esté disponible
- **Dependencias**: El template instala las últimas versiones estables

---

**¡Tu API Express.js estará lista en minutos! 🚀**
