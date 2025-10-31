import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import './Otzyvy.css'

const Otzyvy = () => {
  const { user } = useAuth()
  const [reviews, setReviews] = useState([])
  const [newReview, setNewReview] = useState({
    rating: 5,
    comment: ''
  })
  const [showForm, setShowForm] = useState(false)


  useEffect(() => {
    const savedReviews = JSON.parse(localStorage.getItem('reviews') || '[]')
    setReviews(savedReviews)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!newReview.comment.trim()) {
      alert('Введите текст отзыва')
      return
    }

    const review = {
      id: Date.now(),
      userId: user.id,
      userName: user.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString()
    }

    const updatedReviews = [review, ...reviews]
    setReviews(updatedReviews)
    localStorage.setItem('reviews', JSON.stringify(updatedReviews))
    
    setNewReview({ rating: 5, comment: '' })
    setShowForm(false)
  }

  const handleChange = (e) => {
    setNewReview({
      ...newReview,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="otzyvy">
      <div className="container">
        <h1>ОТЗЫВЫ</h1>

        {user ? (
          <div className="review-form-section">
            {!showForm ? (
              <button 
                className="btn"
                onClick={() => setShowForm(true)}
              >
                Написать отзыв
              </button>
            ) : (
              <form onSubmit={handleSubmit} className="review-form">
                <h3>Оставить отзыв</h3>
                <div className="form-group">
                  <label>Оценка:</label>
                  <select 
                    name="rating" 
                    value={newReview.rating}
                    onChange={handleChange}
                  >
                    <option value="5">★★★★★</option>
                    <option value="4">★★★★☆</option>
                    <option value="3">★★★☆☆</option>
                    <option value="2">★★☆☆☆</option>
                    <option value="1">★☆☆☆☆</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Комментарий:</label>
                  <textarea
                    name="comment"
                    value={newReview.comment}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Поделитесь вашим мнением о нашем магазине..."
                    required
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn">
                    Отправить отзыв
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setShowForm(false)}
                  >
                    Отмена
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div className="not-authorized">
            <p>Для оставления отзыва необходимо авторизоваться</p>
          </div>
        )}

        <div className="reviews-list">
          <h2>Отзывы покупателей</h2>
          {reviews.length === 0 ? (
            <div className="no-reviews">
              <p>Пока нет отзывов. Будьте первым!</p>
            </div>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="review-card">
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
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Otzyvy