import { useState } from 'react'
import '../styles/Auth.css'
import axios, { type AxiosResponse } from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function SignIn() {

    const [userName, setUserName] = useState('')
    const [userEmail, setUserEmail] = useState('')
    const [userPassword, setUserPassword] = useState('')
    const [passwordConfirm, setPasswordConfirm] = useState('')

    const [errorMessage, setErrorMessage] = useState('')

    const navigate = useNavigate()

    const signIn = async (e: React.FormEvent) => {
        e.preventDefault();
        if (userPassword !== passwordConfirm) {
            setErrorMessage('Паролі не співпадають!');
            return;
        }

        const userData = {
            name: userName,
            email: userEmail,
            password: userPassword
        };

        console.log(userData)

        const authServiceUrl = import.meta.env.VITE_AUTH_SERVICE_URL

        try {
            console.log('Сервіс❤❌🤣😍🙌😁🤦‍♀️🤦‍♂️', authServiceUrl)
            
            const res: AxiosResponse = await axios.post(`${authServiceUrl}/users/signin`, userData)
            localStorage.setItem('token', res.data.token)
            localStorage.setItem('user', JSON.stringify(res.data.user))

            console.log('✅ Реєстрація успішна:', res.data)

            navigate('/profile')

        } catch (err: any) {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data);
                if (err.response.data.message.startsWith('Duplicate entry ')) {
                    setErrorMessage(`Користувач з поштою '${userEmail}' вже існує!`)
                }
            } else {
                console.error('❌ Мережева помилка:', err.message);
            }
        }
    }

    return (
        <>
            <div className="register-cube">
                <h2>Реєстрація</h2>
                <form onSubmit={signIn}>
                    <input
                        type="text"
                        onChange={name => setUserName(name.target.value)}
                        placeholder="Ім’я"
                        required
                    />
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
                    <input
                        type="password"
                        onChange={password => setPasswordConfirm(password.target.value)}
                        placeholder="Підтвердьте пароль"
                        required
                    />
                    <button type="submit">Зареєструватися</button>
                </form>

                { errorMessage !== '' ?
                    <p className='error'>{errorMessage}</p> :
                    <></>
                }

                <Link to='/login'><button>LogIn</button></Link>
             </div>
        </>
    )
}

export default SignIn