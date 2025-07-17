import pool from '../db'
import { QueryResult } from 'mysql2'

export async function selectAllUsers(): Promise<QueryResult> {
    const [rows] = await pool.execute(`SELECT * FROM contacts`)
    return rows
}

export async function selectUserContacts(user_id: number): Promise<QueryResult> {
    const [rows] = await pool.execute(`
            SELECT contacts.contact_id as contact_id, users.name
            FROM contacts
                JOIN users ON contacts.contact_id = users.id
            WHERE
                contacts.user_id = ?
        `, [user_id])
    return rows
}

export async function createNewContact(user1_id: number, user2_email: number) {
    const [user2_id] = await pool.execute(`SELECT id FROM users WHERE email = ?`, [user2_email])
    
    if (!(user2_id as any)[0]) {
        throw new Error('Такого користувача не існує!')
    }

    if (user1_id === (user2_id as any)[0].id) {
        throw new Error('Користувач не може мати контакт з собою!')
    }

    const [rows1] = await pool.execute(`INSERT INTO contacts (user_id, contact_id) VALUES (?, ?)`, [user1_id, (user2_id as any)[0].id])
    const [rows2] = await pool.execute(`INSERT INTO contacts (user_id, contact_id) VALUES (?, ?)`, [(user2_id as any)[0].id, user1_id])

    return { rows1, rows2 }
}

