import React from 'react'
import { Link } from 'react-router-dom'
import './Glavnaya.css'

const Glavnaya = () => {
  return (
    <div className="glavnaya">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>ДОБРО ПОЖАЛОВАТЬ В ДЕСНА-СКЕЙТШОП!</h1>
            <p>Лучшие компоненты для вашего скейтборда уже сегодня.</p>
            <Link to="/katalog" className="btn">
              СМОТРЕТЬ КАТАЛОГ
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature">
              <h3>Качественные доски</h3>
              <p>Профессиональные деки из канадского клена</p>
            </div>
            <div className="feature">
              <h3>Колеса и подвески</h3>
              <p>Компоненты для любого стиля катания</p>
            </div>
            <div className="feature">
              <h3>Аксессуары</h3>
              <p>Все необходимое для сборки и обслуживания</p>
            </div>
          </div>
        </div>
      </section>

      <section className="izbrannye-tovary">
        <div className="container">
          <h2>ПОПУЛЯРНЫЕ ТОВАРЫ</h2>
          <div className="tovary-grid">
            <div className="tovar-card">
              <div className="tovar-image">Изображение доски</div>
              <h3>Доска для скейтборда</h3>
              <p>Профессиональная дека 8.0"</p>
              <div className="price">4 590 ₽</div>
              <button className="btn">В корзину</button>
            </div>
            <div className="tovar-card">
              <div className="tovar-image">Изображение колес</div>
              <h3>Комплект колес</h3>
              <p>Колеса 54mm 99A</p>
              <div className="price">2 890 ₽</div>
              <button className="btn">В корзину</button>
            </div>
            <div className="tovar-card">
              <div className="tovar-image">Изображение подвесок</div>
              <h3>Подвески Thunder</h3>
              <p>Прочные подвески 149mm</p>
              <div className="price">3 790 ₽</div>
              <button className="btn">В корзину</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Glavnaya