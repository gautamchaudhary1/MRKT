import React, { useState, useMemo } from 'react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';
import styles from './ShopPage.module.css';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = PRODUCTS;

    // Filter by category
    if (activeCategory !== 'All') {
      list = list.filter(p => p.category === activeCategory);
    }

    // Filter by search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price);
      case 'rating':     return [...list].sort((a, b) => b.rating - a.rating);
      default:           return list;
    }
  }, [activeCategory, sortBy, search]);

  return (
    <main className={styles.page}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <p className={styles.heroEyebrow}>The Setup Shop</p>
        <h1 className={styles.heroTitle}>
          Build your<br />perfect desk.
        </h1>
        <p className={styles.heroSub}>
          Curated gear for developers, creators, and power users.
        </p>
      </section>

      {/* ── Controls ── */}
      <section className={styles.controls}>
        <input
          className={styles.search}
          type="text"
          placeholder="Search products…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className={styles.filters}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.active : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          className={styles.sort}
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </section>

      {/* ── Results count ── */}
      <p className={styles.count}>
        {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
      </p>

      {/* ── Grid ── */}
      {filtered.length > 0 ? (
        <section className={styles.grid}>
          {filtered.map((p, i) => (
            <div key={p.id} style={{ animationDelay: `${i * 0.05}s` }}>
              <ProductCard product={p} />
            </div>
          ))}
        </section>
      ) : (
        <div className={styles.empty}>
          <span>🔍</span>
          <p>No products match your search.</p>
          <button onClick={() => { setSearch(''); setActiveCategory('All'); }}>
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}
