import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import connectMongo from './db/db'
import { Message } from './db/models/Message'

const app = express()
app.use(express.json())

connectMongo()

// POST /messages
app.post('/messages', async (req, res) => {
  const { from, to, text } = req.body

  if (!from || !to || !text) {
    return res.status(400).json({ message: 'Всі поля обов’язкові' })
  }

  try {
    const message = await Message.create({ from, to, text })
    res.status(201).json(message)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Помилка при збереженні повідомлення' })
  }
})

// GET /messages/:user1/:user2
app.get('/messages/:user1/:user2', async (req, res) => {
  const { user1, user2 } = req.params

  try {
    const messages = await Message.find({
      $or: [
        { from: user1, to: user2 },
        { from: user2, to: user1 }
      ]
    }).sort({ timestamp: 1 })

    res.json(messages)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Помилка при отриманні повідомлень' })
  }
})

const PORT = Number(process.env.SERVER_PORT)
const HOST = process.env.SERVER_HOST as string
app.listen(PORT, HOST, () => {
    console.log(`http://${HOST}:${PORT}`)
})
