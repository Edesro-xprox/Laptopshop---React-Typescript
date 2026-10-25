import type { HeaderProps } from "./HeaderType";

/*Pick se usa para seleccionar propiedades específicas de un tipo, en este caso se selecciona algunas
propiedades del tipo HeaderProps*/
type NavbarProps = Pick<
  HeaderProps,
  | 'cart'
  | 'removeFromCart'
  | 'modifyQuantity'
  | 'removeCart'
  | 'isEmpty'
  | 'cartTotal'
  | 'loadingCart'
  | 'isViewCart'
  | 'isViewLogout'
> & {
  onLogout: () => void;
};

export type { NavbarProps }