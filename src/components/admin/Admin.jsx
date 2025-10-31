import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './Admin.css'

const Admin = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/')
      return
    }

    // Загружаем данные из localStorage
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    const savedReviews = JSON.parse(localStorage.getItem('reviews') || '[]')
    
    setOrders(savedOrders)
    setReviews(savedReviews)

    // Моковые товары для админки
    const mockProducts = [
      {
        id: 1,
        name: 'Скейтборд Pro Deck',
        description: 'Профессиональный скейтборд для трюков',
        price: 8990,
        category: 'skateboards',
        stock: 15
      },
      {
        id: 2,
        name: 'Скейтборд Classic',
        description: 'Классический скейтборд для города',
        price: 5990,
        category: 'skateboards',
        stock: 10
      },
      {
        id: 3,
        name: 'Кроссовки для скейтинга',
        description: 'Удобные кроссовки для катания',
        price: 4990,
        category: 'obuv',
        stock: 25
      },
      {
        id: 4,
        name: 'Футболка Skate Style',
        description: 'Стильная футболка для скейтеров',
        price: 1990,
        category: 'odezhda',
        stock: 30
      },
      {
        id: 5,
        name: 'Шапка Beanie',
        description: 'Теплая шапка для катания в прохладную погоду',
        price: 1290,
        category: 'aksessuary',
        stock: 20
      },
      {
        id: 6,
        name: 'Защитный шлем',
        description: 'Надежный шлем для безопасности',
        price: 2590,
        category: 'zashchita',
        stock: 12
      }
    ]
    setProducts(mockProducts)
  }, [user, navigate])

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    )
    setOrders(updatedOrders)
    localStorage.setItem('orders', JSON.stringify(updatedOrders))
  }

  const deleteReview = (reviewId) => {
    const updatedReviews = reviews.filter(review => review.id !== reviewId)
    setReviews(updatedReviews)
    localStorage.setItem('reviews', JSON.stringify(updatedReviews))
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="admin">
        <div className="container">
          <div className="not-authorized">
            <h2>Доступ запрещен</h2>
            <p>Только администраторы могут просматривать эту страницу</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="admin">
      <div className="container">
        <h1>ПАНЕЛЬ АДМИНИСТРАТОРА</h1>

        <div className="admin-content">
          <div className="admin-sidebar">
            <nav className="admin-nav">
              <button 
                className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                Заказы
              </button>
              <button 
                className={`nav-btn ${activeTab === 'products' ? 'active' : ''}`}
                onClick={() => setActiveTab('products')}
              >
                Товары
              </button>
              <button 
                className={`nav-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Отзывы
              </button>
            </nav>
          </div>

          <div className="admin-main">
            {activeTab === 'orders' && (
              <div className="orders-admin">
                <h2>Управление заказами</h2>
                <div className="orders-list">
                  {orders.map(order => (
                    <div key={order.id} className="admin-order-card">
                      <div className="order-header">
                        <h3>Заказ #{order.id}</h3>
                        <select 
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="status-select"
                        >
                          <option value="pending">В обработке</option>
                          <option value="shipped">Отправлен</option>
                          <option value="delivered">Доставлен</option>
                        </select>
                      </div>
                      <div className="order-details">
                        <p><strong>Клиент:</strong> {order.userId}</p>
                        <p><strong>Адрес:</strong> {order.address}</p>
                        <p><strong>Телефон:</strong> {order.phone}</p>
                        <p><strong>Дата доставки:</strong> {new Date(order.deliveryDate).toLocaleDateString('ru-RU')}</p>
                        <p><strong>Сумма:</strong> {order.total} ₽</p>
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
              </div>
            )}

            {activeTab === 'products' && (
              <div className="products-admin">
                <h2>Управление товарами</h2>
                <div className="products-grid">
                  {products.map(product => (
                    <div key={product.id} className="admin-product-card">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <div className="product-details">
                        <span>Цена: {product.price} ₽</span>
                        <span>На складе: {product.stock}</span>
                        <span>Категория: {product.category}</span>
                      </div>
                      <div className="product-actions">
                        <button className="btn">Редактировать</button>
                        <button className="btn btn-secondary">Удалить</button>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn add-product-btn">
                  Добавить товар
                </button>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-admin">
                <h2>Управление отзывами</h2>
                <div className="reviews-list">
                  {reviews.map(review => (
                    <div key={review.id} className="admin-review-card">
                      <div className="review-header">
                        <div className="reviewer-info">
                          <strong>{review.userName}</strong>
                          <div className="rating">
                            {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                          </div>
                        </div>
                        <div className="review-date">
                          {new Date(review.date).toLocaleDateString('ru-RU')}
                        </div>
                      </div>
                      <div className="review-comment">
                        {review.comment}
                      </div>
                      <button 
                        className="btn btn-secondary delete-btn"
                        onClick={() => deleteReview(review.id)}
                      >
                        Удалить отзыв
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Admin