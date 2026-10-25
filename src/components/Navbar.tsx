import { LayoutGrid, Search } from 'lucide-react';
import logoHeader from '../assets/img/nextShop.png';
import logoutHeader from '../assets/img/logout.png';
import house from '../assets/img/house.png';
import carrito from '../assets/img/carrito.png';
import { getImageUrl } from '../utils/image.ts';
import './Navbar.css';
import type { NavbarProps } from '../types/NavbarType.ts';
import { useNavigate } from 'react-router-dom';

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

  const handleHouseClick = () =>{
    navigate('/shopPage');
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
          <input type="search" placeholder="Buscar productos..." aria-label="Buscar productos" />
          <button type="button" aria-label="Buscar">
            <Search size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="shop-navbar-actions" aria-label="Acciones de usuario">
          <div className="carrito shop-navbar-cart">
            <button
              type="button"
              className="shop-navbar-icon-button"
              aria-label="Carrito de compras"
              style={{ display: isViewCart ? 'flex' : 'none' }}
            >
              <img src={carrito} alt="" />
            </button>
            <div id="carrito" className="bg-white p-3">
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
                      <td colSpan={4} className="text-center">
                        Cargando carrito...
                      </td>
                    </tr>
                  ) : isEmpty ? (
                    <tr>
                      <td colSpan={4} className="text-center">El carrito esta vacio</td>
                    </tr>
                  ) : cart.map((c) => (
                    <tr key={c._id}>
                      <td>
                        <img className="img-fluid" src={getImageUrl(c.type, c.image)} alt={c.name} />
                      </td>
                      <td>{c.name}</td>
                      <td className="fw-bold">{c.price}</td>
                      <td className="flex align-items-start gap-4">
                        <button
                          onClick={() => modifyQuantity(c._id, -1)}
                          type="button"
                          className="btn btn-dark"
                        >
                          -
                        </button>
                        {c.quantity}
                        <button
                          onClick={() => modifyQuantity(c._id, 1)}
                          type="button"
                          className="btn btn-dark"
                        >
                          +
                        </button>
                      </td>
                      <td>
                        <button
                          onClick={() => removeFromCart(c._id)}
                          className="btn btn-danger"
                          type="button"
                        >
                          X
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {isEmpty ? null : (
                <p className="text-end">
                  Total pagar: <span className="fw-bold">${cartTotal}</span>
                </p>
              )}
              <button
                onClick={removeCart}
                className="btn btn-dark w-100 mt-3 p-2"
                style={{ display: isViewLogout ? 'block' : 'none' }}
              >
                Vaciar Carrito
              </button>
            </div>
          </div>
          <button type="button" onClick={onLogout} className="shop-navbar-icon-button" title="Salir de la app">
            <img src={logoutHeader} alt="Salir" />
          </button>
          <button type="button" onClick={handleHouseClick} className="shop-navbar-icon-button" title="Volver a Inicio">
            <img src={house} alt="Inicio" />
          </button>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
