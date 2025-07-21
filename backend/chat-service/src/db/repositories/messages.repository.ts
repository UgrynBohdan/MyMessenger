import connectMongo from '../db'
import { Message } from '../models/Message'
connectMongo()

export async function createNewMessage(from: number, to: number, text: string) {
    return await Message.create({ from, to, text })
}

export async function findUsersMessages(user1_id: number, user2_id: number) {
    return await Message.find({
        $or: [
            { from: user1_id, to: user2_id },
            { from: user2_id, to: user1_id }
        ]
    }).sort({ timestamp: 1 })
}