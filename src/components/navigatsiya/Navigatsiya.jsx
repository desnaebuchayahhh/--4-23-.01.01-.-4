import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Navigatsiya.css'

const Navigatsiya = () => {
  const { user, logout, getCartItemsCount } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="navigatsiya">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="logo">
            ДЕСНА-СКЕЙТШОП
          </Link>
          
          <div className="nav-links">
            <Link to="/katalog">Каталог</Link>
            <Link to="/otzyvy">Отзывы</Link>
            <Link to="/korzina" className="cart-link">
              Корзина
              {getCartItemsCount() > 0 && (
                <span className="cart-count">{getCartItemsCount()}</span>
              )}
            </Link>
            
            {user ? (
              <>
                <Link to="/lichny-kabinet">Личный кабинет</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="admin-link">Админ</Link>
                )}
                <button onClick={handleLogout} className="btn-logout">
                  Выйти
                </button>
              </>
            ) : (
              <>
                <Link to="/avtorizachiya">Войти</Link>
                <Link to="/registratsiya">Регистрация</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigatsiya