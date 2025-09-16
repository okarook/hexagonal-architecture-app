import { Request, Response } from 'express';
import { NotifyClientUseCase } from '@/notifications/application/notify-client.use-case';

export const notifyClientController = (notifyClientUseCase: NotifyClientUseCase) =>
    async (req: Request, res: Response) => {
        try {
            const command = {
                clientId: req.body.clientId,
                message: req.body.message,
            };

            await notifyClientUseCase(command);

            res.status(200).send('Notification process started successfully.');
        } catch (error) {
            console.error('Failed to process notification request:', error);
            res.status(500).json({ message: 'Internal server error.' });
        }
    };