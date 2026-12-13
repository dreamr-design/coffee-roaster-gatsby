import React from 'react';
import { Script } from 'gatsby';

const year = new Date().getFullYear();

const trim = (path) => path.replace(/\/+$/, '') || '/';

/**
 * The shared shell around every page: the header, the page, the footer, then the theme's script, which
 * Script starts once React has taken over the elements it edits
 * @param {object} props - The page as children, and its location, which marks its own link as current
 */
export default function Layout({ children, location }) {
  const current = (path) => ((path === '/blog/' ? /^\/blog(\/page\/\d+)?\/?$/.test(trim(location.pathname)) : trim(path) === trim(location.pathname)) ? { 'aria-current': 'page' } : {});
  return (
<>
<a className="skip" href="#main">Skip to content</a>
<p className="announce"><span>Roasted Monday, shipped Tuesday</span><span className="announce__sep" aria-hidden="true">/</span><span>Free shipping on every subscription</span></p>

<header className="site-header">
  <div className="wrap site-header__inner">
    <a className="brand" href="/" aria-label="Brasswick Roasting Co., home">
      <svg className="brand__mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2.5" /><g transform="rotate(-35 20 20)"><ellipse cx="20" cy="20" rx="8" ry="11.5" fill="currentColor" /><path className="brand__crease" d="M20 8.8c-3.2 4-3.2 7.2 0 11.2s3.2 7.2 0 11.2" fill="none" strokeWidth="2" strokeLinecap="round" /></g></svg>{' '}
      <span className="brand__word">Brasswick<small>Roasting Co.</small></span>
    </a>{' '}
    <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span className="nav-toggle__bars" aria-hidden="true"></span><span className="nav-toggle__label">Menu</span></button>
    <nav className="site-nav" id="site-nav" aria-label="Main">
      <ul>
        <li><a href="/shop/" {...current("/shop/")}>Shop</a></li>
        <li><a href="/shop/#boxes">Subscriptions</a></li>
        <li><a href="/#wholesale">Wholesale</a></li>
        <li><a href="/about/" {...current("/about/")}>About</a></li>
        <li><a href="/blog/" {...current("/blog/")}>Blog</a></li>
        <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
      </ul>
    </nav>
    <a className="pouch" href="/cart/" {...current("/cart/")}>
      <span className="pouch__word">Your bag</span>{' '}
      <span className="pouch__art">
        <svg viewBox="0 0 36 44" aria-hidden="true"><path className="pouch__kraft" d="M6 9h24l2 33H4z" /><path className="pouch__kraft" d="M4 2h28l-1 8H5z" /><path className="pouch__tie" d="M1 5h34" /></svg>{' '}
        <span className="pouch__count" data-bag-count="">3</span>
      </span>{' '}
      <span className="sr-only">items</span>
    </a>
  </div>
</header>
{children}
<footer className="site-footer">
  <div className="wrap site-footer__grid">
    <div className="site-footer__about">
      <a className="brand brand--footer" href="/" aria-label="Brasswick Roasting Co., home">
        <svg className="brand__mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2.5" /><g transform="rotate(-35 20 20)"><ellipse cx="20" cy="20" rx="8" ry="11.5" fill="currentColor" /><path className="brand__crease" d="M20 8.8c-3.2 4-3.2 7.2 0 11.2s3.2 7.2 0 11.2" fill="none" strokeWidth="2" strokeLinecap="round" /></g></svg>{' '}
        <span className="brand__word">Brasswick<small>Roasting Co.</small></span>
      </a>
      <p>Direct-trade specialty coffee, roasted every Monday on a 1962 drum roaster named Mabel, in an old brass foundry on the Tacoma tideflats.</p>
    </div>
    <div>
      <h2 className="site-footer__title">Coffee</h2>
      <ul><li><a href="/shop/">The four coffees</a></li><li><a href="/shop/#boxes">Subscription boxes</a></li><li><a href="/shop/#brew">Pick by how you brew</a></li><li><a href="/shop/#faq">Shipping and gifts</a></li><li><a href="/#roast-log">Roast logs</a></li></ul>
    </div>
    <div>
      <h2 className="site-footer__title">Company</h2>
      <ul><li><a href="/about/">Our story</a></li><li><a href="/about/#team">The crew</a></li><li><a href="/#wholesale">Wholesale</a></li><li><a href="/blog/">Blog</a></li><li><a href="/contact/">Contact</a></li></ul>
    </div>
    <div>
      <h2 className="site-footer__title">Tasting bar</h2>
      <p>1620 Foundry Row<br />Tacoma, WA 98421<br />Saturdays, 9 AM to 2 PM</p>
    </div>
  </div>
  <div className="wrap site-footer__base">
    <p>&copy; {year} Brasswick Roasting Co. All rights reserved.</p>
    <p>Roasted in Tacoma. Shipped to all fifty states.</p>
  </div>
  <p className="theme-credit">Free theme by <a href="https://dreamr-design.github.io/dreamr-web" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
</footer>
<Script src="/assets/js/main.js" />
</>
  );
}
