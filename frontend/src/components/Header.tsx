import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'
import '../styles/Header.css'

function Header() {
    const location = useLocation()

    return(
        <>
            <div className='header'>
                <img src={logo} className='logo' />

                <div>
                    {!(location.pathname === '/') ? <Link to="/" >Головна</Link> : <a className='disable'>Головна</a>}
                    <Link to="/about">Про нас</Link>
                    <Link to="/contact">Контакти</Link>
                </div>

                <div>
                    <button>SingIn</button>
                    <button>LogIn</button>
                </div>
            </div>
        </>
    )
}

export default Header