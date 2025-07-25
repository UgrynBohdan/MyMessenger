import express from 'express'
import { createProxyMiddleware } from 'http-proxy-middleware'
import dotenv from 'dotenv'
import http from 'http'
import cors from 'cors'
import loggerMiddleware from './middlewares/logger'
import { errorMiddleware, notFoundMiddleware } from './middlewares/error'

dotenv.config()

const app = express()
app.use(cors())
app.use(loggerMiddleware)
const server = http.createServer(app)

// 🔄 Проксі WebSocket та HTTP запити на /chat → chat-service
const chatProxy = createProxyMiddleware({
    target: process.env.CHAT_SERVICE_URL,
    changeOrigin: true,
    ws: true, // <<< дозволяє WebSocket
    pathRewrite: { '^/chat': '' },
})

app.use('/chat', chatProxy)

// Proxy routes
app.use('/auth', createProxyMiddleware({ target: process.env.AUTH_SERVICE_URL, changeOrigin: true, pathRewrite: {'^/auth': ''} }))
app.use('/user', createProxyMiddleware({ target: process.env.USER_SERVICE_URL, changeOrigin: true, pathRewrite: {'^/user': ''} }))

// Health check
app.get('/', (req, res) => res.send('API Gateway is running'))

app.use(errorMiddleware)
app.use(notFoundMiddleware)

// 👂 Обробка WebSocket апгрейдів
server.on('upgrade', chatProxy.upgrade) // <<< це критично для WS

const PORT = Number(process.env.API_GATEWAY_PORT)

server.listen(PORT, () => {
  console.log(`🚪 API Gateway is running on port ${PORT}`)
})
