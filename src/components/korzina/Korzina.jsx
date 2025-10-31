import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Korzina.css'

const Korzina = () => {
  const { 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    getCartTotal,
    clearCart,
    user 
  } = useAuth()
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (!user) {
      navigate('/avtorizachiya')
      return
    }
    navigate('/zakaz')
  }

  if (cart.length === 0) {
    return (
      <div className="korzina">
        <div className="container">
          <h1>КОРЗИНА</h1>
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
    <div className="korzina">
      <div className="container">
        <h1>КОРЗИНА</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="item-price">{item.price} ₽</div>
                </div>
                <div className="item-controls">
                  <div className="quantity-controls">
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  <div className="item-total">
                    {item.price * item.quantity} ₽
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Итого</h3>
            <div className="summary-row">
              <span>Товары ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
              <span>{getCartTotal()} ₽</span>
            </div>
            <div className="summary-row total">
              <span>Общая сумма</span>
              <span>{getCartTotal()} ₽</span>
            </div>
            
            <button 
              className="btn checkout-btn"
              onClick={handleCheckout}
            >
              Оформить заказ
            </button>
            
            <button 
              className="btn btn-secondary clear-btn"
              onClick={clearCart}
            >
              Очистить корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Korzina