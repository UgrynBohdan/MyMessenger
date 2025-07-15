import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()

import * as errorMiddlewares from './middlewares/error';
import loggerMiddleware from './middlewares/logger';
import router from './routes/users.routes';

const app = express();
app.use(express.json())

// Дозволити доступ з клієнта (порт 5173)
// app.use(cors({
//   origin: 'http://localhost:5173',
//   credentials: true, // якщо потрібні cookie або токени
// }));

// або просто для всіх:
app.use(cors());

app.use(loggerMiddleware)


app.use(router)

// TEST
import { Request, Response } from 'express'
import authMiddleware from './middlewares/auth';

app.post('/test/jwt/verify', authMiddleware, (req: Request, res: Response) => {
    res.json({ isValid: 'OK' })
})
// TEST

app.use(errorMiddlewares.notFoundMiddleware)
app.use(errorMiddlewares.errorMiddleware)


const PORT = Number(process.env.SERVER_PORT)
const HOST = process.env.SERVER_HOST as string
app.listen(PORT, HOST, () => {
    console.log(`Сервер працює на http://${HOST}:${PORT}`);
});
