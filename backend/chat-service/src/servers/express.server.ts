import express from 'express'
import loggerMiddleware from '../middlewares/logger'
import cors from 'cors'
import messagesRouter from '../routes/messages.route'
import * as errorsMiddlewares from '../middlewares/error'

const app = express()
app.use(express.json())
app.use(loggerMiddleware)

// Дозволити доступ з api-gateway (порт 8080)
// app.use(cors({
//   origin: process.env.GATEWAY_ORIGIN,
//   credentials: true, // якщо потрібні cookie або токени
// }))

app.use(cors())

app.use(messagesRouter)

app.use(errorsMiddlewares.notFoundMiddleware)
app.use(errorsMiddlewares.errorMiddleware)

export default app
