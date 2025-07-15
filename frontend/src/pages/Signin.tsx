import { useState } from 'react'
import '../styles/Auth.css'
import axios from 'axios';

function SignIn() {

    const [userName, setUserName] = useState('')
    const [userEmail, setUserEmail] = useState('')
    const [userPassword, setUserPassword] = useState('')
    const [passwordConfirm, setPasswordConfirm] = useState('')

    const signIn = (e: React.FormEvent) => {
        e.preventDefault();
        if (userPassword !== passwordConfirm) {
            alert('Паролі не співпадають!');
            return;
        }

        const userData = {
            name: userName,
            email: userEmail,
            password: userPassword
        };

        const authServiceUrl = import.meta.env.VITE_AUTH_SERVICE_URL
        axios.post(`${authServiceUrl}/users/signin`, userData)
        .then(res => console.log('✅ Успішно:', res.data))
        .catch(err => {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data);
            } else {
                console.error('❌ Мережева помилка:', err.message);
            }
        })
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
             </div>
        </>
    )
}

export default SignIn