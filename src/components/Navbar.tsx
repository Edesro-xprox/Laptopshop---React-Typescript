import { useState, useEffect, useRef } from 'react';
import { LayoutGrid, Search, Settings, X } from 'lucide-react';
import logoHeader from '../assets/img/nextShop.png';
import house from '../assets/img/house.png';
import carrito from '../assets/img/carrito.png';
import { getImageUrl } from '../utils/image.ts';
import './Navbar.css';
import type { NavbarProps } from '../types/NavbarType.ts';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart.ts';

function Navbar({
  cart,
  removeFromCart,
  modifyQuantity,
  removeCart,
  isEmpty,
  cartTotal,
  loadingCart,
  isViewCart,
  isViewLogout,
  onLogout
}: NavbarProps) {
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const settingsRef = useRef<HTMLDivElement>(null);
  const { all } = useCart();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsSettingsOpen(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!settingsRef.current?.contains(e.target as Node)) {
        setIsSettingsOpen(false);
      }
    };

    if (!isCartOpen && !isSettingsOpen) return;

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isCartOpen, isSettingsOpen]);

  const handleHouseClick = () => {
    navigate('/shopPage');
  }

  const handleSearch = () => {
    const type = all.find(p => p.name.includes(search))?.type;
    if (type) {
      navigate('/catalogPage', { state: { type } });
    } else {
      return;
    }
  }

  return (
    <div className="shop-navbar">
      <div className="shop-navbar-content">
        <a className="shop-navbar-logo" href="#" aria-label="NextShop">
          <img src={logoHeader} alt="NextShop" />
        </a>

        <button type="button" className="shop-navbar-categories">
          <LayoutGrid size={19} aria-hidden="true" />
          <span>Categorías</span>
        </button>

        <div className="shop-navbar-search">
          <input type="search" placeholder="Buscar productos..." value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Buscar productos" />
          <button type="button" aria-label="Buscar" onClick={handleSearch}>
            <Search size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="shop-navbar-actions" aria-label="Acciones de usuario">
          <div className="carrito shop-navbar-cart">
            <button
              type="button"
              className="shop-navbar-icon-button"
              aria-label="Carrito de compras"
              title="Carrito de compras"
              style={{ display: isViewCart ? 'flex' : 'none' }}
              onClick={() => setIsCartOpen((prev) => !prev)}
            >
              <img src={carrito} alt="" />
            </button>
          </div>
          <div className="shop-navbar-settings" ref={settingsRef}>
            <button
              type="button"
              className="shop-navbar-icon-button"
              title="Ajustes"
              aria-label="Ajustes"
              aria-haspopup="menu"
              aria-expanded={isSettingsOpen}
              aria-controls="shop-navbar-settings-menu"
              onClick={() => {
                setIsCartOpen(false);
                setIsSettingsOpen((open) => !open);
              }}
            >
              <Settings size={22} aria-hidden="true" />
            </button>
            {isSettingsOpen && (
              <div
                id="shop-navbar-settings-menu"
                className="shop-navbar-settings-menu"
                role="menu"
              >
                <button type="button" role="menuitem" onClick={onLogout}>
                  Salir
                </button>
              </div>
            )}
          </div>
          <button type="button" onClick={handleHouseClick} className="shop-navbar-icon-button" title="Volver a Inicio">
            <img src={house} alt="Inicio" />
          </button>
        </nav>
      </div>

      {/* Backdrop de la barra lateral */}
      {isCartOpen && (
        <div
          className="cart-sidebar-overlay"
          onClick={() => setIsCartOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Barra lateral derecha del carrito */}
      <aside
        id="carrito"
        className={`cart-sidebar ${isCartOpen ? 'cart-sidebar-open' : ''}`}
        aria-label="Carrito de compras"
      >
        <div className="cart-sidebar-header">
          <div className="d-flex align-items-center gap-2">
            <img src={carrito} alt="" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
            <h3 className="cart-sidebar-title">Carrito de compras</h3>
          </div>
          <button
            type="button"
            className="cart-sidebar-close"
            onClick={() => setIsCartOpen(false)}
            aria-label="Cerrar carrito"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-sidebar-body">
          <table className="w-100 table">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {loadingCart ? (
                <tr>
                  <td colSpan={5} className="text-center">
                    Cargando carrito...
                  </td>
                </tr>
              ) : isEmpty ? (
                <tr>
                  <td colSpan={5} className="text-center">El carrito esta vacio</td>
                </tr>
              ) : cart.map((c) => (
                <tr key={c._id}>
                  <td>
                    <img className="img-fluid" src={getImageUrl(c.type, c.image)} alt={c.name} />
                  </td>
                  <td>{c.name}</td>
                  <td className="fw-bold">{c.price}</td>
                  <td>
                    <div className="cart-quantity-controls">
                      <button
                        onClick={() => modifyQuantity(c._id, -1)}
                        type="button"
                        className="btn btn-dark"
                        aria-label="Reducir cantidad"
                      >
                        -
                      </button>
                      <span>{c.quantity}</span>
                      <button
                        onClick={() => modifyQuantity(c._id, 1)}
                        type="button"
                        className="btn btn-dark"
                        aria-label="Aumentar cantidad"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>
                    <button
                      onClick={() => removeFromCart(c._id)}
                      className="btn btn-danger"
                      type="button"
                      aria-label="Eliminar producto"
                    >
                      X
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-sidebar-footer">
          {isEmpty ? null : (
            <p className="text-end mb-2">
              Total pagar edson12: <span className="fw-bold">S/{cartTotal}</span>
            </p>
          )}
          <button
            onClick={removeCart}
            className="btn btn-dark w-100 mt-2 p-2"
            style={{ display: isViewLogout ? 'block' : 'none' }}
          >
            Vaciar Carrito
          </button>
        </div>
      </aside>
    </div>
  );
}

export default Navbar;
