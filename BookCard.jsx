import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function BookCard({ book }) {
  const { user, addToCart } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!user) {
      navigate("/login", {
        state: {
          from: "/books",
          message: "Please login first to add books to your cart."
        }
      });
      return;
    }

    addToCart(book);
  };

  return (
    <article className="book-card">
      <img src={book.image} alt={book.title} />
      <div className="book-card-content">
        <div className="book-meta">
          <span>{book.category}</span>
          <span>{book.rating} stars</span>
        </div>
        <h3>{book.title}</h3>
        <p className="author-name">by {book.author}</p>
        <p>{book.description}</p>
        <div className="book-card-footer">
          <strong>Rs. {book.price}</strong>
          <button
            className="primary-btn"
            onClick={handleAddToCart}
            disabled={book.stock === 0}
          >
            {book.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
