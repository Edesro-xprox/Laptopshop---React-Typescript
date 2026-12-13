import { useLocation } from "react-router-dom";
import Header from "../components/Header";
import Product from "../components/Product";
import { useCart } from "../hooks/useCart";

function CatalogPage(){
    const location = useLocation();
    const selectedType = (location.state as { type?: string } | null)?.type || '';
    const  { 
        loadCatalog, data, addToCart, addingIds, cart, removeFromCart, modifyQuantity, isEmpty, cartTotal,
        loadProducts, removeCart, loadingCart, select, handleSelect  
    } = useCart(selectedType);

    const handleProductCategorySelect = (type: string) => {
        handleSelect(type);
    };

    return(
        <div className="store-page-background">
            <Header 
                cart={cart} 
                removeFromCart={removeFromCart} 
                modifyQuantity={modifyQuantity} 
                removeCart={removeCart} 
                isEmpty={isEmpty} 
                cartTotal={cartTotal}
                loadProducts={loadProducts}
                loadingCart={loadingCart}
                select={select}
                handleSelect={handleProductCategorySelect}
                isViewType={true}
                isViewCart={true}
                isViewLogout={true}
            />
            <main className="mt-5 main-shop p-2">
                <h2 className="text-center">Nuestra Colección</h2>
                <div className="row">
                    {loadCatalog ? (
                    <div className="d-flex justify-content-center text-center mt-5 fs-4">
                        <div className='spin-loading'></div>
                        Cargando productos...
                    </div>
                    ) :
                    data.length == 0 ?
                    (<p className="text-center mt-5 fs-4">No hay items disponibles</p>)
                    : (
                    data.map(d => (
                        <Product
                            price={d.price}
                            name={d.name}
                            image={d.image}
                            key={d._id}
                            description={d.description}
                            product={d}
                            addToCart={addToCart}
                            isAdding={addingIds.includes(d._id)}
                            type={d.type}
                            isViewAddCart={false}
                        />
                        ))
                    )}
                </div>
            </main>
            <footer className="bg-dark mt-5 py-5">
                <div className="container-xl">
                <p className="text-white text-center fs-4 mt-4 m-md-0">Next Shop - Todos los derechos reservados</p>
                </div>
            </footer>
        </div>
    )
}

export default CatalogPage;
