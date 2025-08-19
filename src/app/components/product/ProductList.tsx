import ProductCard from "./ProductCard"
async function getproducts() {
	const data = await fetch("http://localhost:4000/products")
	const res = await data.json()

	return res
}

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

const ProductList = async () => {
	const products = await getproducts()
	return (
		<>
			<div className="small-container">
				<div className="row">
					{products.map((product: Product) => (
						<ProductCard key={product.id} product={product} />
					))}
				</div>
			</div>
		</>
	)
}

export default ProductList
