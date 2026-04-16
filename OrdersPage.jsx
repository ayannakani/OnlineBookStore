import { useEffect, useMemo, useState } from "react";
import useAuth from "../hooks/useAuth";
import api from "../services/api";

const initialAddress = {
  fullName: "",
  phone: "",
  city: "",
  state: "",
  postalCode: "",
  addressLine: ""
};

function OrdersPage() {
  const { cart, updateCartQuantity, clearCart } = useAuth();
  const [orders, setOrders] = useState([]);
  const [address, setAddress] = useState(initialAddress);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const loadOrders = async () => {
    const { data } = await api.get("/orders/my-orders");
    setOrders(data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleOrder = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty");
      return;
    }

    try {
      await api.post("/orders", {
        orderItems: cart.map((item) => ({
          book: item._id,
          quantity: item.quantity
        })),
        shippingAddress: address
      });
      clearCart();
      setAddress(initialAddress);
      setMessage("Order placed successfully");
      loadOrders();
    } catch (err) {
      setError(err.response?.data?.message || "Order could not be placed");
    }
  };

  return (
    <div className="dashboard-grid">
      <section className="panel">
        <h2>Checkout</h2>
        {error && <div className="alert error">{error}</div>}
        {message && <div className="alert success">{message}</div>}
        <div className="cart-list">
          {cart.length === 0 && <p>Your cart is empty right now.</p>}
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <div>
                <strong>{item.title}</strong>
                <p>Rs. {item.price}</p>
              </div>
              <div className="cart-controls">
                <button onClick={() => updateCartQuantity(item._id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateCartQuantity(item._id, item.quantity + 1)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <h3>Total: Rs. {total}</h3>

        <form className="checkout-form" onSubmit={handleOrder}>
          <input
            placeholder="Full name"
            value={address.fullName}
            onChange={(event) => setAddress({ ...address, fullName: event.target.value })}
            required
          />
          <input
            placeholder="Phone"
            value={address.phone}
            onChange={(event) => setAddress({ ...address, phone: event.target.value })}
            required
          />
          <input
            placeholder="City"
            value={address.city}
            onChange={(event) => setAddress({ ...address, city: event.target.value })}
            required
          />
          <input
            placeholder="State"
            value={address.state}
            onChange={(event) => setAddress({ ...address, state: event.target.value })}
            required
          />
          <input
            placeholder="Postal code"
            value={address.postalCode}
            onChange={(event) => setAddress({ ...address, postalCode: event.target.value })}
            required
          />
          <textarea
            placeholder="Full delivery address"
            value={address.addressLine}
            onChange={(event) => setAddress({ ...address, addressLine: event.target.value })}
            required
          />
          <button className="primary-btn" type="submit">
            Place Order
          </button>
        </form>
      </section>

      <section className="panel">
        <h2>My Orders</h2>
        <div className="orders-list">
          {orders.length === 0 && <p>No orders yet.</p>}
          {orders.map((order) => (
            <article key={order._id} className="order-card">
              <strong>{new Date(order.createdAt).toLocaleDateString()}</strong>
              <p>Status: {order.status}</p>
              <p>Total: Rs. {order.totalAmount}</p>
              <p>Items: {order.orderItems.map((item) => item.title).join(", ")}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default OrdersPage;
