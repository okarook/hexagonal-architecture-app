import { Request, Response } from 'express';
import { FindConversationsUseCase } from '@/conversation/application/find-conversations.use-case';
import { CreateConversationUseCase } from '@/conversation/application/create-conversation.use-case';

export const createConversationController = (useCase: CreateConversationUseCase) =>
    async (req: Request, res: Response) => {
        try {
            const command = {
                clientId: req.body.clientId,
                jobId: req.body.jobId,
                channel: req.body.channel,
                recipientPhoneNumber: req.body.recipientPhoneNumber,
                expirationDate: new Date(req.body.expirationDate),
            };
            const newConversation = await useCase(command);
            res.status(201).json(newConversation.toPrimitives());
        } catch (error) {
            if (error instanceof Error && error.message.includes('conversación activa')) {
                res.status(409).json({ message: error.message });
            } else {
                res.status(500).json({ message: 'Error interno del servidor.' });
            }
        }
    };

export const findConversationsController = (useCase: FindConversationsUseCase) =>
    async (req: Request, res: Response) => {
        try {
            const filters = {
                clientId: req.query.clientId as string,
                jobId: req.query.jobId as string,
                recipientPhoneNumber: req.query.recipientPhoneNumber as string,
                active: req.query.active ? req.query.active === 'true' : undefined,
            };
            const conversations = await useCase(filters);
            res.status(200).json(conversations.map(c => c.toPrimitives()));
        } catch (error) {
            res.status(500).json({ message: 'Error al buscar conversaciones' });
        }
    };