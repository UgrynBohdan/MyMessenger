import axios from "axios"

interface IUserData {
    email: string,
    password: string
}

export async function authPostLogin(userData: IUserData): Promise<void> {
    const authServiceUrl = import.meta.env.VITE_GATEWAY_ORIGIN    

    const res = await axios.post(`${authServiceUrl}/auth/login`, userData)

    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify(res.data.user))

    console.log('✅ Реєстрація успішна:', res.data)
}

export async function authPostSignin(userData: IUserData): Promise<void> {
    const authServiceUrl = import.meta.env.VITE_GATEWAY_ORIGIN

    const res = await axios.post(`${authServiceUrl}/users/signin`, userData)
    
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify(res.data.user))

    console.log('✅ Реєстрація успішна:', res.data)
}