import Image from "next/image"
import Link from "next/link"

type Product = {
	id: string
	name: string
	slug: string
	description: string
	price: number
	image: string
	category: string
	inStock: boolean
}

const ProductCard = ({ product }: { product: Product }) => {
	return (
		<div className="col-4">
			<Link href={`products/${product.id}`}>
				<Image
					alt={product.name}
					src={product.image}
					width={200}
					height={200}
				/>
				<h4 className="fw-medium">{product.name}</h4>
				<div className="rating">
					<i className="fa-solid fa-star"></i>
					<i className="fa-solid fa-star"></i>
					<i className="fa-solid fa-star"></i>
					<i className="fa-solid fa-star"></i>
					<i className="fa-regular fa-star"></i>
					<span className="total-reviews">{product.category}</span>
				</div>
				<div className="price">
					<del>{product.price}</del> {product.price}
				</div>
			</Link>
		</div>
	)
}
export default ProductCard
