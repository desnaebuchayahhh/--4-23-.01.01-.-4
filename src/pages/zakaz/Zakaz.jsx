import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Zakaz.css'

const Zakaz = () => {
  const { cart, getCartTotal, clearCart, user } = useAuth()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    address: user?.address || '',
    deliveryDate: '',
    phone: user?.phone || '',
    notes: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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


    if (!formData.address.trim()) {
      setError('Введите адрес доставки')
      setLoading(false)
      return
    }

    if (!formData.deliveryDate) {
      setError('Выберите дату доставки')
      setLoading(false)
      return
    }

    const selectedDate = new Date(formData.deliveryDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (selectedDate < today) {
      setError('Дата доставки не может быть меньше текущей даты')
      setLoading(false)
      return
    }

    if (!formData.phone.trim()) {
      setError('Введите номер телефона')
      setLoading(false)
      return
    }

    try {
   
      const order = {
        id: Date.now(),
        userId: user.id,
        items: cart,
        total: getCartTotal(),
        address: formData.address,
        deliveryDate: formData.deliveryDate,
        phone: formData.phone,
        notes: formData.notes,
        status: 'pending',
        createdAt: new Date().toISOString()
      }

  
      const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]')
      localStorage.setItem('orders', JSON.stringify([...existingOrders, order]))
      
   
      clearCart()
      
     
      navigate('/lichny-kabinet', { 
        state: { 
          message: `Заказ #${order.id} успешно оформлен!` 
        }
      })
    } catch (error) {
      setError('Ошибка при оформлении заказа')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="zakaz">
        <div className="container">
          <h1>ОФОРМЛЕНИЕ ЗАКАЗА</h1>
          <div className="empty-cart">
            <p>Ваша корзина пуста</p>
            <button 
              className="btn"
              onClick={() => navigate('/katalog')}
            >
              Перейти в каталог
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="zakaz">
      <div className="container">
        <h1>ОФОРМЛЕНИЕ ЗАКАЗА</h1>
        
        <div className="zakaz-content">
          <div className="order-summary">
            <h3>Ваш заказ</h3>
            <div className="order-items">
              {cart.map(item => (
                <div key={item.id} className="order-item">
                  <span className="item-name">{item.name} × {item.quantity}</span>
                  <span className="item-total">{item.price * item.quantity} ₽</span>
                </div>
              ))}
            </div>
            <div className="order-total">
              <span>Итого:</span>
              <span>{getCartTotal()} ₽</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="order-form">
            <h3>Данные для доставки</h3>
            
            {error && <div className="error">{error}</div>}
            
            <div className="form-group">
              <label>Адрес доставки *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Введите полный адрес доставки"
                required
              />
            </div>

            <div className="form-group">
              <label>Дата доставки *</label>
              <input
                type="date"
                name="deliveryDate"
                value={formData.deliveryDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label>Телефон для связи *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+7 (XXX) XXX-XX-XX"
                required
              />
            </div>

            <div className="form-group">
              <label>Примечания к заказу</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Дополнительные пожелания к заказу..."
                rows="4"
              />
            </div>

            <button 
              type="submit" 
              className="btn submit-btn"
              disabled={loading}
            >
              {loading ? 'Оформление...' : 'Подтвердить заказ'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Zakaz