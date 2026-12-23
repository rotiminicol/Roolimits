import React, { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { PlaygroundCoworkPage } from './pages/PlaygroundCoworkPage';
import { PlaygroundEventsPage } from './pages/PlaygroundEventsPage';
import { StorePage, StoreProductPage } from './pages/StorePage';
import { BlogPage, BlogPostPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import {
  MergeMagPage,
  ProjectDetailPage,
} from './pages/SubPages';

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname || '/');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextPath) => {
    if (nextPath !== path) {
      window.history.pushState({}, '', nextPath);
      setPath(nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { ...product, qty }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    setCartOpen(false);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const renderPage = () => {
    if (path === '/' || path === '/home') {
      return (
        <HomePage
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path === '/work') {
      return (
        <WorkPage
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path.startsWith('/project/')) {
      const slug = path.replace('/project/', '');
      return (
        <ProjectDetailPage
          slug={slug}
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path === '/about') {
      return (
        <AboutPage
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path === '/playground') {
      return (
        <PlaygroundPage
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path === '/playground-cowork') {
      return (
        <PlaygroundCoworkPage
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path === '/playground-events') {
      return (
        <PlaygroundEventsPage
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path.startsWith('/category/')) {
      const slug = path.replace('/category/', '') || 'all-products';
      return (
        <StorePage
          navigate={navigate}
          categorySlug={slug}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
          onAddToCart={addToCart}
        />
      );
    }
    if (path.startsWith('/product-page/')) {
      const slug = path.replace('/product-page/', '');
      return (
        <StoreProductPage
          navigate={navigate}
          slug={slug}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
          onAddToCart={addToCart}
        />
      );
    }
    if (path === '/blog') {
      return (
        <BlogPage
          navigate={navigate}
          categorySlug="all"
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path.startsWith('/blog/categories/')) {
      const categorySlug = path.replace('/blog/categories/', '') || 'all';
      return (
        <BlogPage
          navigate={navigate}
          categorySlug={categorySlug}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path.startsWith('/post/')) {
      const slug = path.replace('/post/', '');
      return (
        <BlogPostPage
          navigate={navigate}
          slug={slug}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path === '/contact') {
      return (
        <ContactPage
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    if (path === '/admin') {
      return <AdminPage navigate={navigate} />;
    }
    if (path === '/merge-mag') {
      return (
        <MergeMagPage
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
        />
      );
    }
    return (
      <HomePage
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />
    );
  };

  return (
    <>
      {renderPage()}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemove={removeFromCart}
        onClear={clearCart}
      />
    </>
  );
}
