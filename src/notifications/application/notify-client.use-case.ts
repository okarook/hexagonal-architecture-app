// src/notifications/application/notify-client.use-case.ts

import { Conversation } from '@/conversation/domain/conversation';
import { FindConversationsUseCase } from '@/conversation/application/find-conversations.use-case';

// No necesitas una nueva interfaz, usa la que ya existe
export interface NotifyClientUseCase {
    (command: { clientId: string, message: string }): Promise<void>;
}

export const notifyClient = (findConversations: FindConversationsUseCase): NotifyClientUseCase =>
    async (command) => {
        const activeConversations = await findConversations({ clientId: command.clientId });

        if (activeConversations.length > 0) {
            console.log(`Sending notification to client ${command.clientId}: "${command.message}"`);
        } else {
            console.log(`Client ${command.clientId} has no active conversations. Notification aborted.`);
        }
    };