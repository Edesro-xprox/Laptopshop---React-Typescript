import { api } from '../api/api.ts';;
import { PRODUCTS } from '../api/endpoints.ts';

const PRODUCTS_SERVICE = {
    getProducts: async (type: string) => {
        const res= await api.get(`${PRODUCTS.getProducts(type)}`);
        return res;
    },
    getAllProducts: async () => {
        const res = await api.get(PRODUCTS.getAllProducts());
        return res;
    },
    setValoration: async (id: string, valoration: number) => {
        const res = await api.patch(PRODUCTS.setValoration(id), { valoration });
        return res;
    }
}

export { PRODUCTS_SERVICE }