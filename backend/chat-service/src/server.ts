import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import messagesRouter from './routes/messages.route'
import loggerMiddleware from './middlewares/logger'
import * as errorsMiddleware from './middlewares/error'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(loggerMiddleware)
app.use(cors())

app.use(messagesRouter)

app.use(errorsMiddleware.notFoundMiddleware)
app.use(errorsMiddleware.errorMiddleware)

const PORT = Number(process.env.SERVER_PORT)
const HOST = process.env.SERVER_HOST as string
app.listen(PORT, HOST, () => {
    console.log(`http://${HOST}:${PORT}`)
})
