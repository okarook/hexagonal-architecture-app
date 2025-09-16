# Hexagonal Architecture App

A TypeScript/Node.js application demonstrating hexagonal architecture (also known as ports and adapters architecture) with Express.js, featuring conversation management and notification modules.

## 🏗️ Architecture Overview

This project follows the hexagonal architecture pattern, organizing code into distinct layers:

- **Domain Layer**: Contains business logic, entities, and value objects
- **Application Layer**: Implements use cases and orchestrates domain operations
- **Infrastructure Layer**: Handles external concerns (HTTP controllers, repositories, etc.)

### Project Structure

```
src/
├── container.ts                    # Dependency injection container
├── main.ts                        # Application entry point
├── swagger.config.ts              # Swagger API documentation config
├── conversation/                  # Conversation module
│   ├── application/               # Use cases
│   │   ├── create-conversation.use-case.ts
│   │   └── find-conversations.use-case.ts
│   ├── domain/                    # Business logic
│   │   ├── conversation.repository.ts
│   │   ├── conversation.ts
│   │   ├── value-objects.spec.ts
│   │   └── value-objects.ts
│   └── infrastructure/            # External adapters
│       ├── conversation.controller.ts
│       └── mocks/
│           └── conversation.repository.mock.ts
└── notifications/                 # Notification module
    ├── application/
    │   └── notify-client.use-case.ts
    └── infrastructure/
        └── notification.controller.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hexagonal-architecture-app
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

#### Development Mode
```bash
npm start
```

#### Build for Production
```bash
npm run build
node dist/main.js
```

The application will start on `http://localhost:3000` by default.

The application exposes RESTful endpoints following the hexagonal architecture pattern. Each endpoint is handled by controllers in the infrastructure layer, which delegate to use cases in the application layer.

### Conversations

- **POST /conversations** - Create a new conversation
- **GET /conversations** - Retrieve all conversations

### Notifications

- **POST /notifications** - Send notifications to clients

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## 🏛️ Architecture Details

### Hexagonal Architecture Benefits
- **Entities**: Core business objects that represent your domain concepts
- **Value Objects**: Immutable objects that describe characteristics of entities
2. **Testability**: Easy to unit test business logic in isolation
3. **Flexibility**: Easy to swap implementations (e.g., different databases, external services)
4. **Maintainability**: Changes to external systems don't affect core business logic

### Key Components

#### Domain Layer
- **Entities**: Core business objects (e.g., `Conversation`)
- **Value Objects**: Immutable objects that describe characteristics
- **Repository Interfaces**: Define contracts for data persistence

#### Application Layer
- **Use Cases**: Implement specific business operations
- **Application Services**: Orchestrate domain operations

#### Infrastructure Layer
- **Controllers**: Handle HTTP requests and responses
- **Repository Implementations**: Concrete implementations of repository interfaces
- **External Service Adapters**: Integrate with external APIs and services

### Dependency Injection

The `container.ts` file serves as a simple dependency injection container, wiring up all dependencies:

1. **Repositories**: Data access layer implementations
2. **Use Cases**: Business logic with injected dependencies
3. **Controllers**: HTTP handlers with injected use cases

## 🛠️ Technologies Used

- **TypeScript**: Type-safe JavaScript development
- **Express.js**: Web framework for Node.js
- **Jest**: Testing framework
- **Swagger**: API documentation
- **UUID**: Unique identifier generation

## 📝 Development Guidelines

### Adding New Features

1. **Domain First**: Start by defining domain entities and value objects
2. **Use Cases**: Implement business logic in application layer
3. **Infrastructure**: Add controllers and external adapters
4. **Tests**: Write comprehensive tests for each layer
5. **Integration**: Wire dependencies in the container

### Code Organization

- Keep domain logic pure (no external dependencies)
- Use dependency injection for external concerns
- Follow single responsibility principle
- Write tests for critical business logic

## 🔧 Configuration

The application uses the following configuration:

- **Port**: Configurable via `PORT` environment variable (default: 3000)
- **TypeScript**: Configured with path mapping (`@/*` -> `src/*`)

## 📚 Further Reading

- [Hexagonal Architecture by Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture/)
- [Clean Architecture by Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Domain-Driven Design](https://domainlanguage.com/ddd/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.
