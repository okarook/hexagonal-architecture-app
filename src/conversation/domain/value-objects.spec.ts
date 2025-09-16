// src/conversation/domain/value-objects.spec.ts

import {
    ConversationIdVO,
    ClientIdVO,
    PhoneNumberVO,
    ConversationActiveVO,
} from './value-objects';

describe('Value Objects', () => {
    it('should correctly create a ConversationIdVO', () => {
        const id = 'some-uuid-123';
        const conversationId = new ConversationIdVO(id);
        expect(conversationId.value).toBe(id);
    });

    it('should correctly create a ClientIdVO', () => {
        const clientId = 'client-id-abc';
        const clientIdVO = new ClientIdVO(clientId);
        expect(clientIdVO.value).toBe(clientId);
    });

    it('should correctly create a PhoneNumberVO', () => {
        const phoneNumber = '+573001234567';
        const phoneNumberVO = new PhoneNumberVO(phoneNumber);
        expect(phoneNumberVO.value).toBe(phoneNumber);
    });

    it('should correctly create a ConversationActiveVO', () => {
        const isActive = true;
        const activeVO = new ConversationActiveVO(isActive);
        expect(activeVO.value).toBe(isActive);
    });
});