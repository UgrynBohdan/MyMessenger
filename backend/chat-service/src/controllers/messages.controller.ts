import { Request, Response } from "express"
import * as messagesRepository from '../db/repositories/messages.repository'

export async function postNewMessage(req: Request, res: Response) {
    const { from, to, text } = req.body

    if (!from || !to || !text) {
        return res.status(400).json({ message: 'Всі поля обов’язкові' })
    }

    try {
        const message = await messagesRepository.createNewMessage(from, to, text)
        res.status(201).json(message)
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Помилка при збереженні повідомлення' })
    }
}

export async function getUsersMessages(req: Request, res: Response) {
    const { user1, user2 } = req.params

    try {
        const messages = await messagesRepository.findUsersMessages(Number(user1), Number(user2))
        res.json(messages)
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Помилка при отриманні повідомлень' })
    }
}