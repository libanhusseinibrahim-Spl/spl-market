
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search, Globe2, ArrowRight, ShieldCheck, Truck,
  Building2, Smartphone, Shirt, Wheat, Car,
  HardHat, Sofa, Sparkles, Menu, X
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
  { name: 'Solar energy systems', type: 'Electronics · Kenya', price: 'Request a quote', tag: 'Popular' },
  { name: 'Industrial coffee beans', type: 'Agriculture · Ethiopia', price: 'Wholesale available', tag: 'Wholesale' },
  { name: 'Commercial vehicle parts', type: 'Vehicles · UAE', price: 'Request a quote', tag: 'Verified supplier' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="top">
        A global marketplace for buyers, suppliers and businesses
        <span>Explore opportunities worldwide ↗</span>
      </div>

      <header>
        <a className="brand" href="#" onClick={closeMenu}>
          <span className="brandmark"><Globe2 size={25}/></span>
          <span>
            SPL <b>MARKET</b>
            <small>ONE WORLD. ONE MARKETPLACE.</small>
          </span>
        </a>

        <nav className={menuOpen ? 'menu-open' : ''}>
          <a href="#categories" onClick={closeMenu}>Categories</a>
          <a href="#suppliers" onClick={closeMenu}>Find suppliers</a>
          <a href="#how" onClick={closeMenu}>How it works</a>
          <a href="#join" onClick={closeMenu}>Join us</a>
        </nav>

        <div className="actions">
          <button className="login">Log in</button>
          <a className="join" href="#join">
            Join for free <ArrowRight size={15}/>
          </a>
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
              and grow your business across borders — all in one place.
            </p>

            <div className="search">
              <Search size={20}/>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="What are you looking for today?"
              />
              <button onClick={() => {
                document.getElementById('suppliers')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                Search <ArrowRight size={16}/>
              </button>
            </div>

            <div className="quick">
              <span>Popular:</span>
              <a href="#categories">Electronics</a>
              <a href="#categories">Vehicles</a>
              <a href="#categories">Construction</a>
              <a href="#categories">Agriculture</a>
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
          <div><Globe2/><b>Worldwide access</b><small>Explore global opportunities</small></div>
          <div><ShieldCheck/><b>Trust & verification</b><small>Build confidence in trade</small></div>
          <div><Truck/><b>Trade connections</b><small>Connect with suppliers</small></div>
          <div><Building2/><b>Business focused</b><small>Built for every business</small></div>
        </section>

        <section id="categories" className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">EXPLORE THE MARKET</div>
              <h2>Find what your business needs</h2>
              <p>Explore products and services across key industries.</p>
            </div>
            <a className="text-link" href="#categories">
              View all categories <ArrowRight size={16}/>
            </a>
          </div>

          <div className="category-grid">
            {categories.map(([name, desc, Icon]) => (
              <a className="category" href="#suppliers" key={name}>
                <span className="cat-icon"><Icon size={23}/></span>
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
              <div className="eyebrow">DISCOVER OPPORTUNITIES</div>
              <h2>Explore the global marketplace</h2>
              <p>
                Examples of listings — supplier profiles and live offers
                will be added as businesses join.
              </p>
            </div>
            <a className="text-link" href="#join">
              Become a supplier <ArrowRight size={16}/>
            </a>
          </div>

          <div className="product-grid">
            {products
              .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()))
              .map((p, i) => (
                <article className="product" key={p.name}>
                  <div className={'product-visual visual-' + i}>
                    <span>{p.tag}</span>
                    <Building2 size={54}/>
                  </div>
                  <div className="product-info">
                    <small>{p.type}</small>
                    <b>{p.name}</b>
                    <div className="product-bottom">
                      <strong>{p.price}</strong>
                      <ArrowRight size={17}/>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </section>

        <section id="how" className="how">
          <div>
            <div className="eyebrow">HOW SPL MARKET WORKS</div>
            <h2>From discovery to connection.</h2>
            <p>
              Whether you are buying or selling, start with a free account
              and connect with businesses worldwide.
            </p>
          </div>

          <div className="steps">
            <div><span>01</span><b>Create your account</b><small>Join as a buyer or supplier.</small></div>
            <div><span>02</span><b>Discover and connect</b><small>Find products, services and businesses.</small></div>
            <div><span>03</span><b>Discuss your deal</b><small>Request quotes and agree terms directly.</small></div>
          </div>
        </section>

        <section id="join" className="cta">
          <div>
            <div className="eyebrow">YOUR NEXT BUSINESS CONNECTION STARTS HERE</div>
            <h2>Ready to reach a wider market?</h2>
            <p>Join SPL Market and discover new opportunities across the world.</p>
          </div>
          <a href="mailto:hello@splmarket.example?subject=SPL%20Market%20early%20access" className="join">
            Register your interest <ArrowRight size={16}/>
          </a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#">
          <span className="brandmark"><Globe2 size={22}/></span>
          <span>
            SPL <b>MARKET</b>
            <small>ONE WORLD. ONE MARKETPLACE.</small>
          </span>
        </a>
        <p>Connecting buyers, suppliers and businesses worldwide.</p>
        <small>© 2026 SPL Market. Early-stage marketplace concept.</small>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
