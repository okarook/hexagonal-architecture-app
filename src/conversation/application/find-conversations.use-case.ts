import { ConversationRepository } from '@/conversation/domain/conversation.repository';
import { Conversation } from '@/conversation/domain/conversation';
import { ClientIdVO, JobIdVO, PhoneNumberVO } from '@/conversation/domain/value-objects';

export interface FindConversationsUseCase {
    (filters: {
        clientId?: string;
        jobId?: string;
        recipientPhoneNumber?: string;
        active?: boolean;
    }): Promise<Conversation[]>;
}

export const findConversations = (repository: ConversationRepository): FindConversationsUseCase =>
    async (filters) => {
        const criteria = {
            clientId: filters.clientId ? new ClientIdVO(filters.clientId) : undefined,
            jobId: filters.jobId ? new JobIdVO(filters.jobId) : undefined,
            recipientPhoneNumber: filters.recipientPhoneNumber ? new PhoneNumberVO(filters.recipientPhoneNumber) : undefined,
            active: filters.active,
        };
        return repository.findByCriteria(criteria);
    };

