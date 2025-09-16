import { ConversationRepository } from '@/conversation/domain/conversation.repository';
import { Conversation } from '@/conversation/domain/conversation';
import { ClientIdVO, JobIdVO, PhoneNumberVO } from '@/conversation/domain/value-objects';

export class ConversationRepositoryMock implements ConversationRepository {
    public conversations: Conversation[] = [];

    async save(conversation: Conversation): Promise<void> {
        const existingIndex = this.conversations.findIndex(c => c.id === conversation.id);
        if (existingIndex !== -1) {
            this.conversations[existingIndex] = conversation;
        } else {
            this.conversations.push(conversation);
        }
    }

    async findByCriteria(criteria: {
        clientId?: ClientIdVO;
        jobId?: JobIdVO;
        recipientPhoneNumber?: PhoneNumberVO;
        active?: boolean;
    }): Promise<Conversation[]> {
        return this.conversations.filter(c => {
            let matches = true;
            if (criteria.clientId) matches = matches && c.clientId === criteria.clientId.value;
            if (criteria.recipientPhoneNumber) matches = matches && c.recipientPhoneNumber === criteria.recipientPhoneNumber.value;
            if (criteria.active !== undefined) matches = matches && c.active === criteria.active;
            return matches;
        });
    }
}