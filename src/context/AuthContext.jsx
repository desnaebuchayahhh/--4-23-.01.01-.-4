import React, { createContext, useState, useContext, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  return useContext(AuthContext)
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState([])

  useEffect(() => {
    const token = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    const savedCart = localStorage.getItem('cart')

    if (token && savedUser) {
      setUser(JSON.parse(savedUser))
    }
    
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
    
    setLoading(false)
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    }
  }, [user])

  const login = async (email, password) => {
    try {
      const users = [
        { id: 1, name: 'Иван Иванов', email: 'user@mail.ru', password: '123', role: 'user' },
        { id: 2, name: 'Админ Админов', email: 'admin@mail.ru', password: '123', role: 'admin' }
      ]

      const foundUser = users.find(u => u.email === email && u.password === password)
      
      if (foundUser) {
        const userData = { ...foundUser }
        delete userData.password
        
        setUser(userData)
        localStorage.setItem('token', 'mock-jwt-token')
        return { success: true }
      } else {
        return { success: false, error: 'Неверный email или пароль' }
      }
    } catch (error) {
      return { success: false, error: 'Ошибка авторизации' }
    }
  }

  const register = async (userData) => {
    try {
      const newUser = {
        id: Date.now(),
        name: userData.fullName,
        email: userData.email,
        phone: userData.phone,
        role: 'user'
      }
      
      setUser(newUser)
      localStorage.setItem('token', 'mock-jwt-token')
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Ошибка регистрации' }
    }
  }

  const logout = () => {
    setUser(null)
    setCart([])
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('cart')
  }

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId))
  }

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const value = {
    user,
    cart,
    login,
    register,
    logout,
    loading,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}