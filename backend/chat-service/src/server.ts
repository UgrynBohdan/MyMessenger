import dotenv from 'dotenv'
dotenv.config()

import app from './servers/express.server'
import WebSocketServer from './servers/websocket.server'

const PORT = Number(process.env.SERVER_PORT)
const HOST = process.env.SERVER_HOST as string

const server = app.listen(PORT, HOST, () => {
    console.log(`Express server is available at the link: http://${HOST}:${PORT}`)
})

WebSocketServer(PORT, HOST, server)