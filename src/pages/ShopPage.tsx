import { useState } from 'react';
import Header from '../components/Header.tsx'
import Product from '../components/Product.tsx'
import RatingStars from '../components/RatingStars.tsx';
import { useCart } from '../hooks/useCart.ts';
import '../App.css';
import './ShopPage.css';
import imgCarrusel1 from '../assets/img/img_carrusel_1.png';
import imgCarrusel2 from '../assets/img/img_carrusel_2.png';
import imgCarrusel3 from '../assets/img/img_carrusel_3.png';
import first_offer from '../assets/img/first_offer.jpg';
import second_offer from '../assets/img/second_offer.jpg';
import { useNavigate } from 'react-router-dom';
import { getImageUrl } from '../utils/image.ts';

function ShopPage() {
  const navigate = useNavigate();
  const {
    cart, removeCart, removeFromCart, modifyQuantity, all, addToCart, addingIds, isEmpty, cartTotal, loadProducts,
    loadCatalog, loadingCart, select, handleSelect
  } = useCart();
  const [carouselPage, setCarouselPage] = useState(0); //hook para manejar los items del carrusel ¡Lo mejor de nextshop!
  const productsPerPage = 4;
  const pageCount = Math.ceil(8 / productsPerPage);
  console.log('all:', all);
  const allTemporal = all.sort((a, b) => b.valoration - a.valoration).slice(0, 8);
  const visibleProducts = allTemporal.slice(carouselPage * productsPerPage, (carouselPage + 1) * productsPerPage)
  const keepWatchingProducts = all.slice(0, 4);
  // const pageCount = Math.ceil(data.length / productsPerPage);
  // const visibleProducts = data.slice(
  //   carouselPage * productsPerPage,
  //   (carouselPage + 1) * productsPerPage
  // );

  const [activeSlide, setActiveSlide] = useState(0); //hook para manejar las imágenes del carrusel
  const carouselImages: string[] = [imgCarrusel1, imgCarrusel2, imgCarrusel3]; //data del carrusel imágenes

  const handleProductTypeSelect = (type: string) => {
    handleSelect(type);
    navigate('/catalogPage', { state: { type } });
  };

  return (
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
        handleSelect={handleProductTypeSelect}
        isViewType={true}
        isViewCart={true}
        isViewLogout={true}
      />

      <section className="header-carousel" aria-label="Carrusel de promociones">
        {carouselImages.length === 0 ? (
          <div className="header-carousel-empty">
            {/* <img src={imgCarrusel1}></img> */}
            {/* <img src={imgCarrusel2}></img>
            <img src={imgCarrusel3}></img> */}
          </div>
        ) : (
          <>
            <img
              className="header-carousel-image"
              src={carouselImages[activeSlide]}
              alt={`Promoción ${activeSlide + 1}`}
            />
            {carouselImages.length > 1 && (
              <>
                <button
                  type="button"
                  className="header-carousel-control header-carousel-previous"
                  onClick={() => setActiveSlide((activeSlide - 1 + carouselImages.length) % carouselImages.length)}
                  aria-label="Imagen anterior"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="header-carousel-control header-carousel-next"
                  onClick={() => setActiveSlide((activeSlide + 1) % carouselImages.length)}
                  aria-label="Imagen siguiente"
                >
                  ›
                </button>
                <div className="header-carousel-indicators">
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={index === activeSlide ? 'is-active' : ''}
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Ir a la imagen ${index + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </section>

      <main className="shop-featured">
        {/* Título y botones de navegación */}
        <div className="shop-featured-heading">
          <h2>¡Lo mejor de NextShop!</h2>
          {pageCount > 1 && (
            <div className="shop-featured-controls">
              <button
                type="button"
                onClick={() => setCarouselPage((carouselPage - 1 + pageCount) % pageCount)}
                aria-label="Mostrar los productos anteriores"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setCarouselPage((carouselPage + 1) % pageCount)}
                aria-label="Mostrar los siguientes productos"
              >
                ›
              </button>
            </div>
          )}
        </div>

        {/* Carrusel de productos */}
        {loadCatalog ? (
          <div className="shop-featured-message" role="status">
            <span className="spin-loading" aria-hidden="true" />
            Cargando productos...
          </div>
        ) : allTemporal.length === 0 ? (
          <p className="shop-featured-message">No hay productos disponibles</p>
        ) : (
          <div className="shop-product-grid">
            {visibleProducts.map((product) => (
              <Product
                price={product.price}
                name={product.name}
                image={product.image}
                key={product._id}
                description={product.description}
                product={product}
                addToCart={addToCart}
                isAdding={addingIds.includes(product._id)}
                type={product.type}
                isViewAddCart={false}
              />
            ))}
          </div>
        )}

        <div className='offers_container'>
          <img className='offers' src={first_offer}></img>
        </div>

        <section className="keepWatching" aria-labelledby="keep-watching-title">
          <h2 id="keep-watching-title">Continúa explorando</h2>
          {loadCatalog ? (
            <p className="keep-watching-message" role="status">Cargando productos...</p>
          ) : keepWatchingProducts.length === 0 ? (
            <p className="keep-watching-message">No hay productos disponibles</p>
          ) : (
            <div className="keep-watching-grid">
              {keepWatchingProducts.map((product) => (
                <article className="keep-watching-product" key={product._id}>
                  <button
                    type="button"
                    className="keep-watching-image-button"
                    onClick={() => navigate('/detailPage', { state: { product } })}
                    aria-label={`Ver detalles de ${product.name}`}
                  >
                    <img
                      src={getImageUrl(product.type, product.image)}
                      alt={product.name}
                    />
                  </button>
                  <button
                    type="button"
                    className="keep-watching-name"
                    onClick={() => navigate('/detailPage', { state: { product } })}
                  >
                    {product.name}
                  </button>
                  <RatingStars rating={product.valoration} />
                  <p className="keep-watching-price">S/{product.price}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className='offers_container'>
          <img className='offers' src={second_offer}></img>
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

export default ShopPage