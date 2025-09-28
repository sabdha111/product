import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import SortOptions from './components/SortOptions';
import ProductList from './components/ProductList';
import productsData from './data/products';
import './App.css';

function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('');

  const categories = useMemo(() => {
    const set = new Set(productsData.map((p) => p.category));
    return Array.from(set);
  }, []);

  const filteredProducts = useMemo(() => {
    let arr = productsData.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase().trim())
    );
    if (category !== 'All') arr = arr.filter((p) => p.category === category);
    if (sort === 'price-asc') arr.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') arr.sort((a, b) => b.price - a.price);
    else if (sort === 'rating-desc') arr.sort((a, b) => b.rating - a.rating);
    else if (sort === 'rating-asc') arr.sort((a, b) => a.rating - b.rating);
    return arr;
  }, [search, category, sort]);

  const handleAddToCart = (product) => console.log('Added to cart:', product.name);

  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <header className="controls">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter categories={categories} selected={category} onChange={setCategory} />
          <SortOptions value={sort} onChange={setSort} />
        </header>
        <section className="content">
          <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
        </section>
      </main>
    </div>
  );
}
export default App;
