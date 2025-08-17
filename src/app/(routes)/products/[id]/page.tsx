import Image from "next/image"

async function getproductDetails(id) {
	const data = await fetch("http://localhost:4000/products/" + id)
	const res = await data.json()

	return res
}

const page = async ({ params }) => {
	const product = await getproductDetails(params.id)
	return (
		<main className="p-6 max-w-3xl mx-auto">
			<h1 className="text-3xl font-bold mb-4">{product.name}</h1>
			<Image
				src={product.image}
				alt={product.name}
				width={200}
				height={400}
				className="w-full h-96 object-cover rounded mb-4"
			/>
			<p className="text-xl text-gray-800 mb-2">${product.price.toFixed(2)}</p>
			<p className="text-gray-600 mb-2">{product.description}</p>
			<p className="text-sm text-gray-500 mb-2">Category: {product.category}</p>
			<p
				className={`text-sm font-semibold ${
					product.inStock ? "text-green-600" : "text-red-500"
				}`}
			>
				{product.inStock ? "In Stock" : "Out of Stock"}
			</p>
		</main>
	)
}

export default page
