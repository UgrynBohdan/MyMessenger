import { Link, useLocation, useNavigate } from 'react-router-dom'
import logo from '/logo.png'
import '../styles/Header.css'

function Header() {
    const location = useLocation()

    const navigate = useNavigate()

    const exitUser = () => {
        console.log('Дані очищено!')
        localStorage.clear()
        navigate('/')
    }

    return(
        <>
            <div className='header'>
                <img src={logo} className='logo' />

                <div className='pagesUrls'>
                    { (location.pathname !== '/') ? <Link to="/" >Головна</Link> : <a className='disable'>Головна</a> }
                    { (location.pathname !== '/about') ? <Link to="/about">Про нас</Link> : <a className='disable'>Про нас</a> }
                    { (location.pathname !== '/profile') ? <Link to="/profile">Профіль</Link> : <a className='disable'>Профіль</a> }
                </div>

                { localStorage.getItem('token') ?
                    <button onClick={exitUser}>Вийти</button>
                    :
                    <div>
                        <Link to='/signin'><button>SingIn</button></Link>
                        <Link to='/login'><button>LogIn</button></Link>
                    </div>
                }
                {/* <button onClick={exitUser}>Вийти</button> */}
            </div>
        </>
    )
}

export default Header