import { Router } from "express"
import * as contactsController from '../controllers/contacts.controller'
import authMiddleware from "../middlewares/auth"

const contactsRouter = Router()

contactsRouter.get('/contacts', authMiddleware, contactsController.getUserContacts)
contactsRouter.post('/contacts', authMiddleware, contactsController.postNewContacts) // Створюємо новий контакт для юзера

export default contactsRouter