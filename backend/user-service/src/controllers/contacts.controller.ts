import { Request, Response } from "express"

export function getUserContacts(req: Request, res: Response) {
    const user_id = req.params.id

}

export function postNewContacts(req: Request, res: Response) {
    req.user?.id
}