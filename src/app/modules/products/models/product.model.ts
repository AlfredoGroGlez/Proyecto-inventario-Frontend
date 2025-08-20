import { ProductPrices } from "./products-prices.model";

export class Product {
    id: number = 0;
    code: string = "";
    name: string = "";
    part_number: string = "";
    barcode: string = "";
    description: string = "";
    brand_id: number = 0;
    product_type_id: number = 0;
    unit_id: number = 0;
    physical_location: string = "";
    stock: number = 0;
    min_stock: number = 0;
    notes: string = "";
    products_prices: ProductPrices = new ProductPrices();
    is_active: boolean = false;
}