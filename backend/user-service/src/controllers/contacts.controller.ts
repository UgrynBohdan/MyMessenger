import { Request, Response } from "express"
import * as repository from "../db/repositories/contacts.repository"

export async function getAllUsers(req: Request, res: Response) {
    res.json({ users: await repository.selectAllUsers() })
}

export async function getUserContacts(req: Request, res: Response) {
    const rows = await repository.selectUserContacts((req as any).user.id)
    res.json({ rows })
}

export async function postNewContacts(req: Request, res: Response) {
    const rows = await repository.createNewContact((req as any).user.id, req.body.contact_email)
    res.json({ rows })
}