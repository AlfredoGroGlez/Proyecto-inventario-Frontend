import { Product } from "./product.model";

export class ProductGrid extends Product {
    brand_name: string = ''
    product_type: string = '';
    discounted_price: string = '';
    price_with_vat: string = '';
    sale_price: string = '';
}