import type { HeaderProps } from "../types/HeaderType.ts";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';
import './Header.css';

function Header({
    cart,
    removeFromCart,
    modifyQuantity,
    removeCart,
    isEmpty,
    cartTotal,
    loadProducts,
    loadingCart,
    select,
    handleSelect,
    isViewType,
    isViewCart,
    isViewLogout
}: HeaderProps) {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        localStorage.removeItem('user');
        localStorage.removeItem('cartId');
        navigate('/loginPage');
    };

    return (
        <header className="header">
            <Navbar
                cart={cart}
                removeFromCart={removeFromCart}
                modifyQuantity={modifyQuantity}
                removeCart={removeCart}
                isEmpty={isEmpty}
                cartTotal={cartTotal}
                loadingCart={loadingCart}
                isViewCart={isViewCart}
                isViewLogout={isViewLogout}
                onLogout={handleLogout}
            />
            <div className="header-categories bg-dark py-3" style={{ display: isViewType ? 'block' : 'none' }}>
                <div className="container-xl d-flex justify-content-center align-items-center gap-3 flex-wrap text-white">
                    <span className="fw-bold fs-4 me-3" style={{ color: '#E89301' }}>¡Lo mejor en tecnología!</span>
                    <button onClick={() => { loadProducts('headphone'); handleSelect('headphone'); }} className="btn btn-outline-light fs-5 px-4 py-2 fw-semibold border-2" style={{ minWidth: '130px', color: select == 'headphone' ? '#E89301' : "white" }}>Audífonos</button>
                    <button onClick={() => { loadProducts('cellphone'); handleSelect('cellphone'); }} className="btn btn-outline-light fs-5 px-4 py-2 fw-semibold border-2" style={{ minWidth: '130px', color: select == 'cellphone' ? '#E89301' : "white" }}>Celulares</button>
                    <button onClick={() => { loadProducts('laptop'); handleSelect('laptop'); }} className="btn btn-outline-light fs-5 px-4 py-2 fw-semibold border-2" style={{ minWidth: '130px', color: select == 'laptop' ? '#E89301' : "white" }}>Laptops</button>
                    <button onClick={() => { loadProducts('television'); handleSelect('television'); }} className="btn btn-outline-light fs-5 px-4 py-2 fw-semibold border-2" style={{ minWidth: '130px', color: select == 'television' ? '#E89301' : "white" }}>Televisores</button>
                    <button onClick={() => { loadProducts('camera'); handleSelect('camera'); }} className="btn btn-outline-light fs-5 px-4 py-2 fw-semibold border-2" style={{ minWidth: '130px', color: select == 'camera' ? '#E89301' : "white" }}>Cámaras</button>
                </div>
            </div>
        </header>
    )
}

export default Header;