import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search, Globe2, ArrowRight, ShieldCheck, Truck,
  Building2, Smartphone, Shirt, Wheat, Car,
  HardHat, Sofa, Sparkles, Menu, X, User,
  LayoutDashboard, LogOut
} from 'lucide-react';
import './style.css';

const categories = [
  ['Electronics', 'Phones, computers & devices', Smartphone],
  ['Fashion', 'Clothing, shoes & accessories', Shirt],
  ['Agriculture', 'Farm supplies & equipment', Wheat],
  ['Vehicles', 'Cars, parts & motorcycles', Car],
  ['Construction', 'Materials, tools & machinery', HardHat],
  ['Home & Living', 'Furniture & household goods', Sofa],
  ['Business Services', 'Professional services & logistics', Building2],
  ['More categories', 'Explore the marketplace', Sparkles]
];

const products = [
  {
    name: 'Solar energy systems',
    category: 'Electronics',
    country: 'Kenya',
    price: 'Request a quote',
    tag: 'Popular'
  },
  {
    name: 'Industrial coffee beans',
    category: 'Agriculture',
    country: 'Ethiopia',
    price: 'Wholesale available',
    tag: 'Wholesale'
  },
  {
    name: 'Commercial vehicle parts',
    category: 'Vehicles',
    country: 'UAE',
    price: 'Request a quote',
    tag: 'Supplier'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [authOpen, setAuthOpen] = useState(false);
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('Buyer');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const closeMenu = () => setMenuOpen(false);

  const openAuth = (type) => {
    setMode(type);
    setMessage('');
    setAuthOpen(true);
    closeMenu();
  };

  const showProducts = () => {
    document.getElementById('suppliers')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProducts = products.filter((p) => {
    const term = search.trim().toLowerCase();

    const matchesSearch =
      `${p.name} ${p.category} ${p.country}`
        .toLowerCase().includes(term);

    const matchesCategory =
      !category || p.category === category;

    return matchesSearch && matchesCategory;
  });

  const selectCategory = (name) => {
    setCategory(name === 'More categories' ? '' : name);
    setSearch('');
    showProducts();
  };

  const handleAuth = (e) => {
    e.preventDefault();
    setMessage(
      'Account system is not connected yet. Please try again after setup.'
    );
  };

  return (
    <>
      <div className="top">
        A global marketplace for buyers, suppliers and businesses
        <span>Explore opportunities worldwide ↗</span>
      </div>

      <header>
        <a className="brand" href="#" onClick={closeMenu}>
          <span className="brandmark">
            <Globe2 size={25}/>
          </span>
          <span>
            SPL <b>MARKET</b>
            <small>ONE WORLD. ONE MARKETPLACE.</small>
          </span>
        </a>

        <nav className={menuOpen ? 'menu-open' : ''}>
          <a href="#categories" onClick={closeMenu}>
            Categories
          </a>
          <a href="#suppliers" onClick={closeMenu}>
            Find suppliers
          </a>
          <a href="#how" onClick={closeMenu}>
            How it works
          </a>
          <a href="#join" onClick={closeMenu}>
            Join us
          </a>
          {menuOpen && (
            <button onClick={() => openAuth('login')}>
              Log in
            </button>
          )}
        </nav>

        <div className="actions">
          <button
            className="login"
            onClick={() => openAuth('login')}
          >
            Log in
          </button>

          <button
            className="join"
            onClick={() => openAuth('register')}
          >
            Join for free <ArrowRight size={15}/>
          </button>
        </div>

        <button
          className="mobile"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25}/> : <Menu size={25}/>}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span></span> GLOBAL TRADE, MADE SIMPLE
            </div>

            <h1>
              Everything you need.<br/>
              <em>One world of</em> opportunity.
            </h1>

            <p>
              Discover products, connect with trusted suppliers,
              and grow your business across borders.
            </p>

            <div className="search">
              <Search size={20}/>
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCategory('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') showProducts();
                }}
                placeholder="What are you looking for today?"
              />
              <button onClick={showProducts}>
                Search <ArrowRight size={16}/>
              </button>
            </div>

            <div className="quick">
              <span>Popular:</span>
              {['Electronics', 'Vehicles',
                'Construction', 'Agriculture'].map((name) => (
                <a
                  href="#suppliers"
                  key={name}
                  onClick={() => selectCategory(name)}
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div className="hero-art">
            <div className="globe">
              <Globe2 size={175} strokeWidth={0.7}/>
            </div>

            <div className="float-card card-one">
              <span className="dot"></span>
              <b>Global connections</b>
              <small>Buyers meet suppliers</small>
            </div>

            <div className="float-card card-two">
              <ShieldCheck size={22}/>
              <span>
                <b>Trust first</b>
                <small>Verification focused</small>
              </span>
            </div>

            <div className="orbit orbit-a"></div>
            <div className="orbit orbit-b"></div>
          </div>
        </section>

        <section className="trust">
          <div>
            <Globe2/>
            <b>Worldwide access</b>
            <small>Explore global opportunities</small>
          </div>
          <div>
            <ShieldCheck/>
            <b>Trust & verification</b>
            <small>Build confidence in trade</small>
          </div>
          <div>
            <Truck/>
            <b>Trade connections</b>
            <small>Connect with suppliers</small>
          </div>
          <div>
            <Building2/>
            <b>Business focused</b>
            <small>Built for every business</small>
          </div>
        </section>

        <section id="categories" className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                EXPLORE THE MARKET
              </div>
              <h2>Find what your business needs</h2>
              <p>Explore products and services.</p>
            </div>
          </div>

          <div className="category-grid">
            {categories.map(([name, desc, Icon]) => (
              <a
                className="category"
                href="#suppliers"
                key={name}
                onClick={() => selectCategory(name)}
              >
                <span className="cat-icon">
                  <Icon size={23}/>
                </span>
                <b>{name}</b>
                <small>{desc}</small>
                <ArrowRight className="cat-arrow" size={17}/>
              </a>
            ))}
          </div>
        </section>

        <section id="suppliers" className="section featured">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                DISCOVER OPPORTUNITIES
              </div>
              <h2>Explore the global marketplace</h2>
              <p>Sample marketplace listings.</p>
            </div>

            <button
              className="text-link"
              onClick={() => {
                setSearch('');
                setCategory('');
              }}
            >
              Show all <ArrowRight size={16}/>
            </button>
          </div>

          {category && <p>Category: {category}</p>}

          <div className="product-grid">
            {filteredProducts.map((p, i) => (
              <article className="product" key={p.name}>
                <div className={'product-visual visual-' + i}>
                  <span>{p.tag}</span>
                  <Building2 size={54}/>
                </div>

                <div className="product-info">
                  <small>{p.category} · {p.country}</small>
                  <b>{p.name}</b>
                  <div className="product-bottom">
                    <strong>{p.price}</strong>
                    <ArrowRight size={17}/>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p>No products found. Try another search.</p>
          )}
        </section>

        <section id="how" className="how">
          <div>
            <div className="eyebrow">
              HOW SPL MARKET WORKS
            </div>
            <h2>From discovery to connection.</h2>
            <p>Connect with businesses worldwide.</p>
          </div>

          <div className="steps">
            <div>
              <span>01</span>
              <b>Create your account</b>
              <small>Join as a buyer or supplier.</small>
            </div>
            <div>
              <span>02</span>
              <b>Discover and connect</b>
              <small>Find products and businesses.</small>
            </div>
            <div>
              <span>03</span>
              <b>Discuss your deal</b>
              <small>Request quotes and agree terms.</small>
            </div>
          </div>
        </section>

        <section id="join" className="cta">
          <div>
            <div className="eyebrow">
              YOUR NEXT BUSINESS CONNECTION
            </div>
            <h2>Ready to reach a wider market?</h2>
            <p>Join SPL Market today.</p>
          </div>

          <button
            className="join"
            onClick={() => openAuth('register')}
          >
            Create account <ArrowRight size={16}/>
          </button>
        </section>
      </main>

      <footer>
        <a className="brand" href="#">
          <span className="brandmark">
            <Globe2 size={22}/>
          </span>
          <span>
            SPL <b>MARKET</b>
            <small>ONE WORLD. ONE MARKETPLACE.</small>
          </span>
        </a>

        <p>Connecting buyers, suppliers and businesses worldwide.</p>
        <small>© 2026 SPL Market.</small>
      </footer>

      {authOpen && (
        <div className="auth-overlay" style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: 16
        }}>
          <div style={{
            background: '#fff',
            color: '#14233b',
            padding: 24,
            borderRadius: 18,
            width: '100%',
            maxWidth: 400,
            boxSizing: 'border-box'
          }}>
            <button
              onClick={() => setAuthOpen(false)}
              style={{ float: 'right' }}
              aria-label="Close"
            >
              <X size={22}/>
            </button>

            <User size={32}/>

            <h2>
              {mode === 'login'
                ? 'Log in to SPL Market'
                : 'Create your account'}
            </h2>

            <form onSubmit={handleAuth} style={{
              display: 'grid',
              gap: 12
            }}>
              {mode === 'register' && (
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={{ padding: 12 }}
                >
                  <option>Buyer</option>
                  <option>Supplier</option>
                </select>
              )}

              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ padding: 12 }}
              />

              <button type="submit" className="join">
                Continue <ArrowRight size={16}/>
              </button>
            </form>

            {message && <p>{message}</p>}

            <button
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setMessage('');
              }}
              style={{ marginTop: 14 }}
            >
              {mode === 'login'
                ? 'New user? Register'
                : 'Already registered? Log in'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
