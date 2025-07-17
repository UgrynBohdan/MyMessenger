import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import path from 'path'
import fs from 'fs'

import * as repositories from '../db/users.repositories'

const PRIVATE_KEY = fs.readFileSync(path.join(__dirname, '../keys/private.pem'), 'utf8')

interface User {
    id: number,
    name: string,
    // email: string,
    role?: string
}

export async function selectAllUsers(req: Request, res: Response): Promise<void> {
    const rows = await repositories.selectAllUsers()
    res.json({ message: rows })
}

export async function signInUser(req: Request, res: Response) {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ message: 'Необхідно email, name і password' });
    }

    const hash_password = await bcrypt.hash(password, 10)
    const rows = await repositories.createUser(name, email, hash_password)
    
    // const user: User = { id: rows.insertId, name, email }
    const user: User = { id: rows.insertId, name }

    const token = jwt.sign(user, PRIVATE_KEY, { algorithm: 'RS256', expiresIn: '1h' })
    res.status(201).json({ token, user })
    // res.status(201).json({ token })
}

export async function logInUser(req: Request, res: Response) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Необхідно email, password' });
    }

    const rows: any = await repositories.selectUser(email)
    const user = rows[0];
    if (!user) return res.status(401).json({ message: 'Користувача не знайдено' })

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ message: 'Невірний пароль' })

    // const userData: User = { id: user.id, name: user.name, email: user.email }
    const userData: User = { id: user.id, name: user.name }


    const token = jwt.sign(userData, PRIVATE_KEY, { algorithm: 'RS256', expiresIn: '1h' })
    res.json({ token, user: userData })
    // res.json({ token })
}

export async function deleteUser(req: Request, res: Response): Promise<void> {
    await repositories.deleteUser((req as any).user.id)
    res.json({ message: 'Користувача видалено' })
}

