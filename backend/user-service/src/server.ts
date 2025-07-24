import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import cors from 'cors'
import contactsRouter from './routes/user.route'
import loggerMiddleware from './middlewares/logger'
import * as errorMiddlewares from './middlewares/error'

dotenv.config()
const app = express()
app.use(express.json())

// Дозволити доступ з api-gateway (порт 8080)
// app.use(cors({
//   origin: process.env.GATEWAY_ORIGIN,
//   credentials: true, // якщо потрібні cookie або токени
// }))
app.use(cors())

app.use(loggerMiddleware)

app.use(contactsRouter)

app.use(errorMiddlewares.notFoundMiddleware)
app.use(errorMiddlewares.errorMiddleware)

const PORT = Number(process.env.SERVER_PORT)
const HOST = process.env.SERVER_HOST as string
app.listen(PORT, HOST, () => {
    console.log(`Сервер доступний за адресою: http://${HOST}:${PORT}`)
})