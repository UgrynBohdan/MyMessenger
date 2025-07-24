import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { authPostLogin } from "../apis/auth"


function LogIn() {
    const [userEmail, setUserEmail] = useState('')
    const [userPassword, setUserPassword] = useState('')

    const [errorMessage, setErrorMessage] = useState('')

    const navigate = useNavigate()

    const logIn = async (e: React.FormEvent) => {
        e.preventDefault();

        const userData = {
            email: userEmail,
            password: userPassword
        }

        try {
            await authPostLogin(userData)
            
        } catch (err: any) {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data)
                setErrorMessage(err.response.data.message)
            } else {
                console.error('❌ Мережева помилка:', err.message)
            }
        }

        navigate('/profile')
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
                    <button type="submit">Війти</button>
                </form>

                { errorMessage !== '' ?
                    <p className="error">{errorMessage}</p>
                    :
                    <></>
                }
                <Link to='/signin'><button>SingIn</button></Link>
             </div>
        </>
    )
}

export default LogIn