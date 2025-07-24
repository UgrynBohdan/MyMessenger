import axios, { type AxiosResponse } from "axios";


export async function chatGetMessages(user_id: number, contact_id: number): Promise<AxiosResponse> {
    const chatServiceUrl = import.meta.env.VITE_GATEWAY_ORIGIN
    const token = localStorage.getItem('token')

    const res = await axios.get(`${chatServiceUrl}/chat/messages/${user_id}/${contact_id}`, { headers: { Authorization: `Bearer ${token}` } })

    console.log('✅ Дані отримано', res.data)

    return res
}

