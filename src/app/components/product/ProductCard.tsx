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
		<div className="max-w-sm rounded overflow-hidden shadow-md border p-4 bg-white">
			<Image
				src={product.image}
				alt={product.name}
				width={300}
				height={200}
				className="w-full h-48 object-cover rounded"
			/>
			<div className="mt-4">
				<h2 className="text-xl font-semibold">{product.name}</h2>
				<p className="text-sm text-gray-500">{product.category}</p>
				<p className="text-gray-700 mt-1">${product.price.toFixed(2)}</p>
				<p className="text-sm text-gray-600 mt-2">{product.description}</p>
				<p
					className={`mt-2 text-sm ${
						product.inStock ? "text-green-600" : "text-red-500"
					}`}
				>
					{product.inStock ? "In Stock" : "Out of Stock"}
				</p>
				<Link
					href={`/products/${product.id}`}
					className="inline-block mt-4 px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700 text-sm"
				>
					View Details
				</Link>
			</div>
		</div>
	)
}
export default ProductCard
