import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './LichnyKabinet.css'

const LichnyKabinet = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  const [activeTab, setActiveTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [message, setMessage] = useState('')


  useEffect(() => {
    if (user) {
      const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
      const userOrders = savedOrders.filter(order => order.userId === user.id)
      setOrders(userOrders)
      
      setUserData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || ''
      })
    }
  }, [user])


  useEffect(() => {
    if (location.state?.message) {
      setMessage(location.state.message)
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  const handleUserDataChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    })
  }

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value
    })
  }

  const saveProfile = (e) => {
    e.preventDefault()

    const updatedUser = { ...user, ...userData }
    localStorage.setItem('user', JSON.stringify(updatedUser))
    setMessage('Данные успешно сохранены!')
  }

  const changePassword = (e) => {
    e.preventDefault()
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage('Новые пароли не совпадают')
      return
    }
    
    if (passwordData.newPassword.length < 6) {
      setMessage('Пароль должен содержать минимум 6 символов')
      return
    }
    
    setMessage('Пароль успешно изменен!')
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (!user) {
    return (
      <div className="lichny-kabinet">
        <div className="container">
          <div className="not-authorized">
            <h2>Доступ запрещен</h2>
            <p>Для доступа к личному кабинету необходимо авторизоваться</p>
            <button 
              className="btn"
              onClick={() => navigate('/avtorizachiya')}
            >
              Войти
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="lichny-kabinet">
      <div className="container">
        <h1>ЛИЧНЫЙ КАБИНЕТ</h1>
        
        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        <div className="cabinet-content">
          <div className="sidebar">
            <div className="user-info">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p className="user-role">{user.role === 'admin' ? 'Администратор' : 'Пользователь'}</p>
            </div>
            
            <nav className="cabinet-nav">
              <button 
                className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                Мои заказы
              </button>
              <button 
                className={`nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                Профиль
              </button>
              <button 
                className={`nav-btn ${activeTab === 'password' ? 'active' : ''}`}
                onClick={() => setActiveTab('password')}
              >
                Смена пароля
              </button>
              <button 
                className="nav-btn logout-btn"
                onClick={handleLogout}
              >
                Выйти
              </button>
            </nav>
          </div>

          <div className="main-content">
            {activeTab === 'orders' && (
              <div className="orders-tab">
                <h2>Мои заказы</h2>
                {orders.length === 0 ? (
                  <div className="no-orders">
                    <p>У вас еще нет заказов</p>
                    <button 
                      className="btn"
                      onClick={() => navigate('/katalog')}
                    >
                      Перейти в каталог
                    </button>
                  </div>
                ) : (
                  <div className="orders-list">
                    {orders.map(order => (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <div className="order-info">
                            <h3>Заказ #{order.id}</h3>
                            <span className={`status ${order.status}`}>
                              {order.status === 'pending' ? 'В обработке' : 
                               order.status === 'shipped' ? 'Отправлен' : 'Доставлен'}
                            </span>
                          </div>
                          <div className="order-date">
                            {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                          </div>
                        </div>
                        <div className="order-details">
                          <div className="order-address">
                            <strong>Адрес:</strong> {order.address}
                          </div>
                          <div className="order-delivery">
                            <strong>Дата доставки:</strong> {new Date(order.deliveryDate).toLocaleDateString('ru-RU')}
                          </div>
                          <div className="order-total">
                            <strong>Сумма:</strong> {order.total} ₽
                          </div>
                        </div>
                        <div className="order-items">
                          <strong>Товары:</strong>
                          <ul>
                            {order.items.map(item => (
                              <li key={item.id}>
                                {item.name} × {item.quantity} - {item.price * item.quantity} ₽
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="profile-tab">
                <h2>Редактирование профиля</h2>
                <form onSubmit={saveProfile}>
                  <div className="form-group">
                    <label>Полное имя</label>
                    <input
                      type="text"
                      name="name"
                      value={userData.name}
                      onChange={handleUserDataChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={userData.email}
                      onChange={handleUserDataChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Телефон</label>
                    <input
                      type="tel"
                      name="phone"
                      value={userData.phone}
                      onChange={handleUserDataChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Адрес</label>
                    <input
                      type="text"
                      name="address"
                      value={userData.address}
                      onChange={handleUserDataChange}
                      placeholder="Ваш адрес по умолчанию"
                    />
                  </div>
                  <button type="submit" className="btn">
                    Сохранить изменения
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'password' && (
              <div className="password-tab">
                <h2>Смена пароля</h2>
                <form onSubmit={changePassword}>
                  <div className="form-group">
                    <label>Текущий пароль</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Новый пароль</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Подтвердите новый пароль</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>
                  <button type="submit" className="btn">
                    Сменить пароль
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LichnyKabinet