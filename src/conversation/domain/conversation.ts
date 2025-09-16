import {
    ConversationActiveVO,
    ConversationCreatedAtVO,
    ConversationExpirationDateVO,
    ConversationIdVO,
    ConversationUpdatedAtVO,
    ChannelTypeVO,
    ClientIdVO,
    JobIdVO,
    PhoneNumberVO,
} from '@/conversation/domain/value-objects';
import { v4 as uuid } from 'uuid';

export interface ConversationPrimitives {
    id: string;
    clientId: string;
    jobId: string;
    channel: string;
    recipientPhoneNumber: string;
    expirationDate: Date;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export class Conversation {
    private constructor(
        private _id: ConversationIdVO,
        private _clientId: ClientIdVO,
        private _jobId: JobIdVO,
        private _channel: ChannelTypeVO,
        private _recipientPhoneNumber: PhoneNumberVO,
        private _expirationDate: ConversationExpirationDateVO,
        private _active: ConversationActiveVO,
        private _createdAt: ConversationCreatedAtVO,
        private _updatedAt: ConversationUpdatedAtVO
    ) {}

    static create(primitives: Omit<ConversationPrimitives, 'id' | 'active' | 'createdAt' | 'updatedAt'>): Conversation {
        return new Conversation(
            new ConversationIdVO(uuid()),
            new ClientIdVO(primitives.clientId),
            new JobIdVO(primitives.jobId),
            new ChannelTypeVO(primitives.channel),
            new PhoneNumberVO(primitives.recipientPhoneNumber),
            new ConversationExpirationDateVO(primitives.expirationDate),
            new ConversationActiveVO(true),
            new ConversationCreatedAtVO(new Date()),
            new ConversationUpdatedAtVO(new Date())
        );
    }

    static fromPrimitives(primitives: ConversationPrimitives): Conversation {
        return new Conversation(
            new ConversationIdVO(primitives.id),
            new ClientIdVO(primitives.clientId),
            new JobIdVO(primitives.jobId),
            new ChannelTypeVO(primitives.channel),
            new PhoneNumberVO(primitives.recipientPhoneNumber),
            new ConversationExpirationDateVO(primitives.expirationDate),
            new ConversationActiveVO(primitives.active),
            new ConversationCreatedAtVO(primitives.createdAt),
            new ConversationUpdatedAtVO(primitives.updatedAt)
        );
    }

    get id(): string { return this._id.value; }
    get clientId(): string { return this._clientId.value; }
    get active(): boolean { return this._active.value; }
    get recipientPhoneNumber(): string { return this._recipientPhoneNumber.value; }

    toPrimitives(): ConversationPrimitives {
        return {
            id: this.id,
            clientId: this.clientId,
            jobId: this._jobId.value,
            channel: this._channel.value,
            recipientPhoneNumber: this.recipientPhoneNumber,
            expirationDate: this._expirationDate.value,
            active: this.active,
            createdAt: this._createdAt.value,
            updatedAt: this._updatedAt.value,
        };
    }
}