const options = {
    info: {
        version: '1.0.0',
        title: 'Conversations API',
        description: 'API para gestionar conversaciones',
    },
    baseDir: __dirname,
    filesPattern: './**/*.ts',
    swaggerUIPath: '/api-docs',
    exposeSwaggerUI: true,
    exposeApiDocs: true,
};

/**
 * @swagger
 * components:
 * schemas:
 * Conversation:
 * type: object
 * properties:
 * id:
 * type: string
 * clientId:
 * type: string
 * jobId:
 * type: string
 * channel:
 * type: string
 * recipientPhoneNumber:
 * type: string
 * expirationDate:
 * type: string
 * format: date-time
 * active:
 * type: boolean
 * createdAt:
 * type: string
 * format: date-time
 * updatedAt:
 * type: string
 * format: date-time
 */

// Rutas con JSDoc
/**
 * @swagger
 * /conversations:
 * post:
 * summary: Crea una nueva conversación
 * tags:
 * - Conversations
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * type: object
 * properties:
 * clientId:
 * type: string
 * jobId:
 * type: string
 * channel:
 * type: string
 * recipientPhoneNumber:
 * type: string
 * expirationDate:
 * type: string
 * format: date-time
 * responses:
 * 201:
 * description: Conversación creada exitosamente
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/Conversation'
 * 409:
 * description: Conflicto - Conversación activa ya existe
 * 500:
 * description: Error del servidor
 */

/**
 * @swagger
 * /conversations:
 * get:
 * summary: Obtiene una lista de conversaciones
 * tags:
 * - Conversations
 * parameters:
 * - in: query
 * name: clientId
 * schema:
 * type: string
 * - in: query
 * name: active
 * schema:
 * type: boolean
 * responses:
 * 200:
 * description: Lista de conversaciones
 * content:
 * application/json:
 * schema:
 * type: array
 * items:
 * $ref: '#/components/schemas/Conversation'
 * 500:
 * description: Error del servidor
 */

export default options;