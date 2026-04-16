import { useEffect, useMemo, useState } from "react";
import BookCard from "../components/BookCard";
import SectionTitle from "../components/SectionTitle";
import api from "../services/api";

function BooksPage() {
  const [data, setData] = useState({ books: [], categories: [] });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const loadBooks = async () => {
      const response = await api.get("/books", { params: { search, category } });
      setData(response.data);
    };

    loadBooks();
  }, [search, category]);

  const categories = useMemo(() => ["", ...data.categories], [data.categories]);

  return (
    <div className="page-stack">
      <section className="content-section">
        <SectionTitle
          eyebrow="Catalog"
          title="Browse the complete collection"
          text="Filter by category, search by title or author, and add books directly to the cart."
        />

        <div className="filters-panel">
          <input
            type="text"
            placeholder="Search by title or author"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => (
              <option key={item || "all"} value={item}>
                {item || "All Categories"}
              </option>
            ))}
          </select>
        </div>

        <div className="book-grid">
          {data.books.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default BooksPage;
