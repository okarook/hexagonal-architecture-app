// src/container.ts

// Dependencias del módulo 'conversation'
import { ConversationRepositoryMock } from './conversation/infrastructure/mocks/conversation.repository.mock';
import { findConversations } from './conversation/application/find-conversations.use-case';
import { createConversation } from './conversation/application/create-conversation.use-case';
import { findConversationsController, createConversationController } from './conversation/infrastructure/conversation.controller';

// Dependencias del nuevo módulo 'notifications'
import { notifyClient } from './notifications/application/notify-client.use-case';
import { notifyClientController } from './notifications/infrastructure/notification.controller';

// 1. Repositorios
const conversationRepository = new ConversationRepositoryMock();

// 2. Casos de Uso (Ensamblaje del Dominio)
const findConversationsUseCase = findConversations(conversationRepository);
const createConversationUseCase = createConversation(conversationRepository, findConversationsUseCase);
const notifyClientUseCase = notifyClient(findConversationsUseCase); // ¡Aquí se inyecta!

// 3. Controladores (Ensamblaje de la Interfaz)
export const conversationRoutes = {
    create: createConversationController(createConversationUseCase),
    find: findConversationsController(findConversationsUseCase),
};

// Y aquí, un nuevo controlador para el módulo 'notifications'
export const notificationRoutes = {
    notify: notifyClientController(notifyClientUseCase)
};