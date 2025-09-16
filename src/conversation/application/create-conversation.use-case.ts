import { ConversationRepository } from '@/conversation/domain/conversation.repository';
import { Conversation, ConversationPrimitives } from '@/conversation/domain/conversation';
import { FindConversationsUseCase } from './find-conversations.use-case';

export interface CreateConversationUseCase {
    (command: Omit<ConversationPrimitives, 'id' | 'active' | 'createdAt' | 'updatedAt'>): Promise<Conversation>;
}

export const createConversation = (
    repository: ConversationRepository,
    findUseCase: FindConversationsUseCase,
): CreateConversationUseCase =>
    async (command) => {
        const activeConversations = await findUseCase({
            recipientPhoneNumber: command.recipientPhoneNumber,
            active: true,
        });

        if (activeConversations.length > 0) {
            throw new Error('Ya existe una conversación activa para este número.');
        }

        const newConversation = Conversation.create(command);
        await repository.save(newConversation);
        return newConversation;
    };