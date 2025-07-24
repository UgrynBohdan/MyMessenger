import { Router } from "express"
import * as messagesController from '../controllers/messages.controller'
import authMiddleware from "../middlewares/auth"

const router = Router()

// POST /messages
// router.post('/messages', authMiddleware, messagesController.postNewMessage)

// GET /messages/:user1/:user2
router.get('/messages/:user1/:user2', authMiddleware, messagesController.getUsersMessages)

export default router