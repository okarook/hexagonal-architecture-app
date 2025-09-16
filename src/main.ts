// src/main.ts

import express from 'express';
import expressJSDocSwagger from 'express-jsdoc-swagger';
import swaggerOptions from './swagger.config';
import { conversationRoutes, notificationRoutes } from './container';

const bootstrap = () => {
    const app = express();
    app.use(express.json());

    expressJSDocSwagger(app)(swaggerOptions);

    app.post('/conversations', conversationRoutes.create);
    app.get('/conversations', conversationRoutes.find);

    // Nueva ruta para el módulo de notificaciones
    app.post('/notifications', notificationRoutes.notify);

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
    });
};

bootstrap();