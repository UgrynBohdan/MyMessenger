import './styles/App.css'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Contacts from './pages/Contacts'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import SignIn from './pages/Signin'
import LogIn from './pages/LogIn'

function App() {

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/contact" element={<Contacts />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/login" element={<LogIn />} />
            </Routes>
        </Router>
    )
}

export default App
