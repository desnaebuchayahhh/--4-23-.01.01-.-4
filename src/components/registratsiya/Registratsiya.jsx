import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Registratsiya.css'

const Registratsiya = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!formData.fullName || !formData.email || !formData.password || !formData.phone) {
      setError('Все поля обязательны для заполнения')
      setLoading(false)
      return
    }

    if (!formData.email.includes('@')) {
      setError('Введите корректный email')
      setLoading(false)
      return
    }

    const result = await register(formData)
    
    if (result.success) {
      navigate('/avtorizachiya')
    } else {
      setError(result.error)
    }
    
    setLoading(false)
  }

  return (
    <div className="registratsiya">
      <div className="container">
        <div className="auth-form">
          <h2>Регистрация</h2>
          
          {error && <div className="error">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Полное имя:</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Пароль:</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Телефон:</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="btn"
              disabled={loading}
            >
              {loading ? 'Регистрация...' : 'Зарегистрироваться'}
            </button>
          </form>
          
          <p className="auth-link">
            Уже есть аккаунт? <Link to="/avtorizachiya">Войдите</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Registratsiya