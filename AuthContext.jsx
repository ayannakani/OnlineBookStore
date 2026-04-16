import { createContext, useEffect, useState } from "react";
import api from "../services/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const savedUser = localStorage.getItem("bookStoreUser");
  const [user, setUser] = useState(() => {
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("bookStoreCart");
    return savedUser && savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("bookStoreCart", JSON.stringify(cart));
    }
  }, [cart, user]);

  useEffect(() => {
    if (!user) {
      setCart([]);
      localStorage.removeItem("bookStoreCart");
    }
  }, [user]);

  const saveUser = (userData) => {
    setUser(userData);
    localStorage.setItem("bookStoreUser", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    localStorage.removeItem("bookStoreUser");
    localStorage.removeItem("bookStoreCart");
  };

  const login = async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    saveUser(data);
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    saveUser(data);
  };

  const addToCart = (book) => {
    if (!user) {
      return false;
    }

    setCart((currentCart) => {
      const existing = currentCart.find((item) => item._id === book._id);
      if (existing) {
        return currentCart.map((item) =>
          item._id === book._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...currentCart, { ...book, quantity: 1 }];
    });

    return true;
  };

  const updateCartQuantity = (bookId, quantity) => {
    if (quantity <= 0) {
      setCart((currentCart) => currentCart.filter((item) => item._id !== bookId));
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) => (item._id === bookId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const value = {
    user,
    cart,
    login,
    register,
    logout,
    addToCart,
    updateCartQuantity,
    clearCart
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
