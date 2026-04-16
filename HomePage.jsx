import { useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import SectionTitle from "../components/SectionTitle";
import BookCard from "../components/BookCard";
import api from "../services/api";

function HomePage() {
  const [featuredBooks, setFeaturedBooks] = useState([]);

  useEffect(() => {
    const loadFeatured = async () => {
      const { data } = await api.get("/books/featured");
      setFeaturedBooks(data);
    };

    loadFeatured();
  }, []);

  return (
    <div className="page-stack">
      <HeroSection />

      <section className="content-section">
        <SectionTitle
          eyebrow="Bestsellers"
          title="Featured books your readers will love"
          text="A modern storefront with curated books, sharp visuals, and strong conversion-focused layout."
        />
        <div className="book-grid">
          {featuredBooks.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      </section>

      <section className="info-grid">
        <article>
          <h3>Responsive UI</h3>
          <p>Built with reusable React components, routing, validation, and mobile-friendly layouts.</p>
        </article>
        <article>
          <h3>Secure Authentication</h3>
          <p>JWT-based login, bcrypt password hashing, role-based access, and environment variable usage.</p>
        </article>
        <article>
          <h3>Backend + MongoDB</h3>
          <p>Express REST APIs, MongoDB database design, CRUD operations, and structured error handling.</p>
        </article>
      </section>
    </div>
  );
}

export default HomePage;
