import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'
import '../styles/Header.css'

function Header() {
    const location = useLocation()

    return(
        <>
            <div className='header'>
                <img src={logo} className='logo' />

                <div className='pagesUrls'>
                    { (location.pathname !== '/') ? <Link to="/" >Головна</Link> : <a className='disable'>Головна</a> }
                    { (location.pathname !== '/about') ? <Link to="/about">Про нас</Link> : <a className='disable'>Про нас</a> }
                    { (location.pathname !== '/contact') ? <Link to="/contact">Контакти</Link> : <a className='disable'>Контакти</a> }
                </div>

                <div>
                    <Link to='/signin'><button>SingIn</button></Link>
                    <Link to='/login'><button>LogIn</button></Link>
                </div>
            </div>
        </>
    )
}

export default Header