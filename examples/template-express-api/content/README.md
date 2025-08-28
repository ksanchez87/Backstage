# ${{ values.name }}

${{ values.description }}

## 🚀 Features

- **Express.js REST API** with modern middleware
- **Health check endpoint** for monitoring
- **Comprehensive testing** with Jest and Supertest
- **Docker support** with multi-stage builds
- **CI/CD pipeline** with GitHub Actions
- **API documentation** with Swagger/OpenAPI
- **Security best practices** with Helmet and CORS
- **Logging** with Morgan
- **Environment configuration** with dotenv

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Docker (optional)
- Git

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd ${{ values.name }}
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

## 🏃‍♂️ Running the Application

### Development Mode

```bash
npm run dev
```

The API will be available at `http://localhost:${{ values.port }}${{ values.basePath }}/`

### Production Mode

```bash
npm start
```

### Docker

```bash
# Build the image
npm run docker:build

# Run the container
npm run docker:run

# Or use docker-compose
npm run docker:compose
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run linting
npm run lint

# Fix linting issues
npm run lint:fix
```

## 📚 API Endpoints

### Health Check

- `GET ${{ values.basePath }}/health` - Service health status

### Root

- `GET ${{ values.basePath }}/` - API information and available endpoints

### Items API

- `GET ${{ values.basePath }}/api/items` - Get all items
- `GET ${{ values.basePath }}/api/items/:id` - Get item by ID
- `POST ${{ values.basePath }}/api/items` - Create new item
- `PUT ${{ values.basePath }}/api/items/:id` - Update item
- `DELETE ${{ values.basePath }}/api/items/:id` - Delete item

## 🔧 Configuration

### Environment Variables

- `PORT` - Server port (default: ${{ values.port }})
- `NODE_ENV` - Environment (development/production)
- `BASE_PATH` - API base path (default: ${{ values.basePath }})

### API Configuration

- **Port**: ${{ values.port }}
- **Base Path**: ${{ values.basePath }}
- **CORS**: Enabled for development
- **Security**: Helmet middleware enabled

## 🐳 Docker

### Build Image

```bash
docker build -t ${{ values.name }} .
```

### Run Container

```bash
docker run -p ${{ values.port }}:${{ values.port }} ${{ values.name }}
```

### Docker Compose

```bash
docker-compose up -d
```

## 🚀 CI/CD

This project includes a comprehensive CI/CD pipeline with GitHub Actions:

- **Testing**: Automated testing on multiple Node.js versions
- **Security**: Security audits and vulnerability scanning
- **Building**: Docker image building and pushing
- **Deployment**: Automated deployment to staging and production

### Workflow Triggers

- Push to `main` branch → Test, Build, Deploy to Production
- Push to `develop` branch → Test, Build, Deploy to Staging
- Pull Request → Test and Security Scan

## 📁 Project Structure

```
${{ values.name }}/
├── src/
│   ├── index.js          # Main application file
│   └── routes/           # Route definitions
│       └── items.js      # Items API routes
├── tests/
│   └── index.test.js     # Test suite
├── .github/
│   └── workflows/        # CI/CD workflows
├── Dockerfile            # Docker configuration
├── docker-compose.yml    # Docker Compose setup
├── package.json          # Dependencies and scripts
└── README.md            # This file
```

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing configuration
- **Input validation**: Request parameter validation
- **Error handling**: Secure error responses
- **Non-root user**: Docker runs as non-root user

## 📊 Monitoring

- **Health checks**: Built-in health endpoint
- **Logging**: Morgan HTTP request logging
- **Metrics**: Ready for integration with monitoring tools
- **Docker health checks**: Container health monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Review the API endpoints

---

**Generated with Backstage Scaffolder** 🎯
