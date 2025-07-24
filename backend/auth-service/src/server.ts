import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()

import * as errorMiddlewares from './middlewares/error';
import loggerMiddleware from './middlewares/logger';
import router from './routes/auth.routes';

const app = express();
app.use(express.json())

// Дозволити доступ з api-gateway (порт 8080)
// app.use(cors({
//   origin: process.env.GATEWAY_ORIGIN,
//   credentials: true, // якщо потрібні cookie або токени
// }))

// або просто для всіх:
app.use(cors())

app.use(loggerMiddleware)


app.use(router)

// TEST
import { Request, Response } from 'express'
import authMiddleware from './middlewares/auth';

app.get('/verify', authMiddleware, (req: Request, res: Response) => {
    res.json({ OK: 'OK' })
})
// TEST

app.use(errorMiddlewares.notFoundMiddleware)
app.use(errorMiddlewares.errorMiddleware)


const PORT = Number(process.env.SERVER_PORT)
const HOST = process.env.SERVER_HOST as string
app.listen(PORT, HOST, () => {
    console.log(`Сервер працює на http://${HOST}:${PORT}`);
});
