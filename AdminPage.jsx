import { useEffect, useState } from "react";
import api from "../services/api";

const initialBook = {
  title: "",
  author: "",
  category: "",
  description: "",
  price: "",
  stock: "",
  image: "",
  featured: false,
  rating: 4.5
};

function AdminPage() {
  const [books, setBooks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialBook);
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadAdminData = async () => {
    const [booksResponse, ordersResponse] = await Promise.all([
      api.get("/books"),
      api.get("/orders")
    ]);
    setBooks(booksResponse.data.books);
    setOrders(ordersResponse.data);
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const resetForm = () => {
    setForm(initialBook);
    setEditingId("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      if (editingId) {
        await api.put(`/books/${editingId}`, {
          ...form,
          price: Number(form.price),
          stock: Number(form.stock)
        });
        setMessage("Book updated successfully");
      } else {
        await api.post("/books", {
          ...form,
          price: Number(form.price),
          stock: Number(form.stock)
        });
        setMessage("Book added successfully");
      }
      resetForm();
      loadAdminData();
    } catch (err) {
      setError(err.response?.data?.message || "Book save failed");
    }
  };

  const handleEdit = (book) => {
    setEditingId(book._id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description,
      price: book.price,
      stock: book.stock,
      image: book.image,
      featured: book.featured,
      rating: book.rating
    });
  };

  const handleDelete = async (id) => {
    await api.delete(`/books/${id}`);
    setMessage("Book deleted successfully");
    loadAdminData();
  };

  const handleStatusUpdate = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    loadAdminData();
  };

  return (
    <div className="dashboard-grid">
      <section className="panel">
        <h2>{editingId ? "Edit Book" : "Add New Book"}</h2>
        {error && <div className="alert error">{error}</div>}
        {message && <div className="alert success">{message}</div>}
        <form className="admin-form" onSubmit={handleSubmit}>
          <input
            placeholder="Book title"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            required
          />
          <input
            placeholder="Author"
            value={form.author}
            onChange={(event) => setForm({ ...form, author: event.target.value })}
            required
          />
          <input
            placeholder="Category"
            value={form.category}
            onChange={(event) => setForm({ ...form, category: event.target.value })}
            required
          />
          <input
            placeholder="Price"
            type="number"
            min="0"
            value={form.price}
            onChange={(event) => setForm({ ...form, price: event.target.value })}
            required
          />
          <input
            placeholder="Stock"
            type="number"
            min="0"
            value={form.stock}
            onChange={(event) => setForm({ ...form, stock: event.target.value })}
            required
          />
          <input
            placeholder="Image URL"
            value={form.image}
            onChange={(event) => setForm({ ...form, image: event.target.value })}
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            required
          />
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) => setForm({ ...form, featured: event.target.checked })}
            />
            Featured book
          </label>
          <button className="primary-btn" type="submit">
            {editingId ? "Update Book" : "Add Book"}
          </button>
          {editingId && (
            <button className="ghost-btn" type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      </section>

      <section className="panel">
        <h2>Manage Books</h2>
        <div className="admin-list">
          {books.map((book) => (
            <article key={book._id} className="admin-card">
              <div>
                <strong>{book.title}</strong>
                <p>
                  {book.author} | {book.category}
                </p>
                <p>
                  Rs. {book.price} | Stock: {book.stock}
                </p>
              </div>
              <div className="inline-actions">
                <button className="ghost-btn" onClick={() => handleEdit(book)}>
                  Edit
                </button>
                <button className="danger-btn" onClick={() => handleDelete(book._id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>

        <h2 className="admin-heading">Manage Orders</h2>
        <div className="admin-list">
          {orders.map((order) => (
            <article key={order._id} className="admin-card">
              <div>
                <strong>{order.user?.name || "Customer"}</strong>
                <p>{order.user?.email}</p>
                <p>
                  {order.orderItems.length} items | Rs. {order.totalAmount}
                </p>
                <p>Status: {order.status}</p>
              </div>
              <select
                value={order.status}
                onChange={(event) => handleStatusUpdate(order._id, event.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Delivered">Delivered</option>
              </select>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminPage;
