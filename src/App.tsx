import { useState, useCallback, useEffect } from 'react';
import { EthicsNotice } from './components/EthicsNotice.tsx';
import { MenuCard } from './components/MenuCard.tsx';
import { CategoryNav } from './components/CategoryNav.tsx';
import { Cart } from './components/Cart.tsx';
import { Reservation } from './components/Reservation.tsx';
import { ChatWidget } from './components/ChatWidget.tsx';
import { useVapiAgent } from './hooks/useVapiAgent.ts';
import { storage } from './utils/storage.ts';
import { MENU } from './constants/menu.ts';
import type { Message } from './types/index.ts';
import './styles/globals.css';

interface CartItem {
  price: number;
  qty: number;
}

function App() {
  // Menu state
  const [selectedCategory, setSelectedCategory] = useState('Starters');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<Record<string, CartItem>>({});

  // Chat/Vapi state
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const savedMessages = storage.loadMessages();
    setMessages(savedMessages);
  }, []);

  const handleMessageReceived = useCallback((message: Message) => {
    setMessages((prev) => {
      const updated = [...prev, message];
      storage.saveMessages(updated);
      return updated;
    });
  }, []);

  const { state, start, stop, send, requestMicPermission } =
    useVapiAgent(handleMessageReceived);

  // Cart functions
  const addToCart = (name: string, price: number) => {
    setCart((prev) => {
      if (prev[name]) {
        return {
          ...prev,
          [name]: { ...prev[name], qty: prev[name].qty + 1 },
        };
      }
      return { ...prev, [name]: { price, qty: 1 } };
    });
  };

  const removeFromCart = (name: string) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[name].qty > 1) {
        updated[name] = { ...updated[name], qty: updated[name].qty - 1 };
      } else {
        delete updated[name];
      }
      return updated;
    });
  };

  const handlePlaceOrder = () => {
    alert('✅ Order placed! We\'ll have it ready shortly.');
    setCart({});
  };

  // Get filtered menu items
  const categories = Object.keys(MENU);
  const allItems = MENU[selectedCategory] || [];
  const filteredItems = searchQuery
    ? allItems.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.desc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allItems;

  return (
    <div className="app">
      <EthicsNotice />

      <div className="main-content">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <div className="hero-tag">Est. 2005 · Lahore, Pakistan</div>
            <div className="hero-title">
              TKR <span>Restaurants</span>
            </div>
            <div className="hero-sub">Global Flavors, Local Soul</div>
            <div className="divider"></div>
            <p className="hero-description">
              From the mountains of Peshawar to the streets of Lahore — 
              every dish tells a story of craft, spice, and tradition.
            </p>
          </div>
        </section>

        {/* Category Navigation */}
        <CategoryNav
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {/* Search */}
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search dishes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Section Heading */}
        <div className="section-heading">{selectedCategory}</div>
        <div className="section-line"></div>

        {/* Menu Grid */}
        <div className={`menu-grid ${filteredItems.length === 0 ? 'no-items' : ''}`}>
          {filteredItems.length === 0 ? (
            <p className="no-items-message">No dishes match your search.</p>
          ) : (
            filteredItems.map((item) => (
              <MenuCard
                key={item.name}
                item={item}
                onAdd={addToCart}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-title">TKR Restaurants</div>
          <div className="footer-info">
            📍 Lahore · Karachi · Islamabad &nbsp;|&nbsp; 📞 042-111-000-TKR
          </div>
          <div className="footer-copyright">© 2025 TKR Restaurants. All rights reserved.</div>
        </footer>
      </div>

      {/* Sidebar */}
      <aside className="sidebar">
        <Cart
          items={cart}
          onRemove={removeFromCart}
          onPlaceOrder={handlePlaceOrder}
        />
        <Reservation />
      </aside>

      {/* Chat Widget */}
      <ChatWidget
        state={state}
        messages={messages}
        onStart={start}
        onStop={stop}
        onSend={send}
        onRequestMicPermission={requestMicPermission}
      />
    </div>
  );
}

export default App;
