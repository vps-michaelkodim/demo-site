import { type ColorId, imageUrl, type Product, productAlt, productImageName, type ProductView } from "../data/products";

export interface ProductImageProps {
    product: Product;
    color: ColorId;
    view?: ProductView;
    /** Value for the `sizes` attribute, so that the browser picks the right file. */
    sizes?: string;
    /** Use an empty string where the text next to the image already names the product. */
    alt?: string;
    loading?: "lazy" | "eager";
}

export function ProductImage({ product, color, view = "front", sizes = "400px", alt, loading = "lazy" }: ProductImageProps) {
    const name = productImageName(product.id, color, view);
    return (
        <img
            srcSet={`${imageUrl(`${name}-sm`)} 400w, ${imageUrl(name)} 800w`}
            sizes={sizes}
            src={imageUrl(name)}
            alt={alt ?? productAlt(product, color, view)}
            width={800}
            height={800}
            loading={loading}
            decoding="async"
        />
    );
}
