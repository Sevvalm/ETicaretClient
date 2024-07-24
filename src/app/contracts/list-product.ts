import { ListProductImages } from "./list-product-images"

export class List_Product {
id?: string
name?: string
price?: number
stock?: number
createdDate?: Date
updatedDate?: Date
productImageFiles? : ListProductImages[];
imagePath : string;
}