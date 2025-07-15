import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"


function LogIn() {
    const [userEmail, setUserEmail] = useState('')
    const [userPassword, setUserPassword] = useState('')

    const [errorMessage, setErrorMessage] = useState('')

    const navigate = useNavigate()

    const logIn = (e: React.FormEvent) => {
        e.preventDefault();

        const authServiceUrl = import.meta.env.VITE_AUTH_SERVICE_URL

        const userData = {
            email: userEmail,
            password: userPassword
        }

        axios.post(`${authServiceUrl}/users/login`, userData)
        .then(res => {
            localStorage.setItem('token', res.data.token)

            console.log('✅ Реєстрація успішна:', res.data)

            navigate('/')
        }).catch(err => {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data)
                setErrorMessage(err.response.data.message)
                // if (err.response.data.message.startsWith('Duplicate entry ')) {
                //     setErrorMessage(`Користувач з поштою '${userEmail}' вже існує!`)
                // }
            } else {
                console.error('❌ Мережева помилка:', err.message)
            }
        })
    }

    return (
        <>
            <div className="register-cube">
                <h2>Реєстрація</h2>
                <form onSubmit={logIn}>
                    <input
                        type="email"
                        onChange={email => setUserEmail(email.target.value)}
                        placeholder="Email"
                        required
                    />
                    <input
                        type="password"
                        onChange={password => setUserPassword(password.target.value)}
                        placeholder="Пароль"
                        required
                    />
                    <button type="submit">Зареєструватися</button>
                </form>
                { errorMessage !== '' ?
                    <p className="error">{errorMessage}</p>
                    :
                    <></>
                }
             </div>
        </>
    )
}

export default LogIn