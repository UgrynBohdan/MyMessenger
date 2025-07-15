import { useEffect, useState } from "react"
import Header from "../components/Header"
import '../styles/Profile.css'
import { useNavigate } from "react-router-dom"
import axios from "axios"

function Profile() {
    const navigate = useNavigate()
    const [isChecking, setIsChecking] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/signin', { replace: true })
            return
        }

        const authServiceUrl = import.meta.env.VITE_AUTH_SERVICE_URL
        axios.get(`${authServiceUrl}/verify`, { headers: { Authorization: `Bearer ${token}` } })
        .then(res => {
            if (res.status !== 200) {
                navigate('/signin', { replace: true })
            }
            setIsChecking(false);
        })
        .catch(err => {
            console.error('❌ Помилка:', err.message)
            navigate('/signin', { replace: true })
        })
    }, [])
    if (isChecking) return null;

    

    return (
        <>
            <Header />

            <div className="profile">
                <div className="left">
                    <div className="userInfo">Верхній блок</div>
                    <div className="contacts">Нижній блок</div>
                </div>
                <div className="chat">Основна частина</div>
            </div>
        </>
    )
}

export default Profile