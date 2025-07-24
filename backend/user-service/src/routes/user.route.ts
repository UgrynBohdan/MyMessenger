import { Router } from "express"
import * as contactsController from '../controllers/contacts.controller'
import authMiddleware from "../middlewares/auth"

const contactsRouter = Router()

// FIXME: додати якусь перевірку доступу користувача
contactsRouter.get('/contacts/all', contactsController.getAllUsers) // Повертає список всіх користувачів
contactsRouter.get('/contacts', authMiddleware, contactsController.getUserContacts) // отримуємо всі контакти юзера
contactsRouter.post('/contacts', authMiddleware, contactsController.postNewContacts) // Створюємо новий контакт для юзера

export default contactsRouter