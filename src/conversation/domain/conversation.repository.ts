import { Conversation } from '@/conversation/domain/conversation';
import { ConversationIdVO, ClientIdVO, JobIdVO, PhoneNumberVO } from '@/conversation/domain/value-objects';

export interface ConversationRepository {
    save(conversation: Conversation): Promise<void>;
    findByCriteria(criteria: {
        clientId?: ClientIdVO;
        jobId?: JobIdVO;
        recipientPhoneNumber?: PhoneNumberVO;
        active?: boolean;
    }): Promise<Conversation[]>;
}