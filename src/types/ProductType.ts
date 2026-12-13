type ProductType = {
    _id: string;
    name: string;
    image: string;
    description: string;
    price: number;
    type: string;
    valoration: number;
}

interface ProductProps{
    product: ProductType;
    image: string;
    name: string;
    price: number;
    description: string;
    addToCart: (product: ProductType) => Promise<unknown>;
    isAdding?: boolean;
    type: string;
    isViewAddCart: boolean;
}

export type {
    ProductType,
    ProductProps
};