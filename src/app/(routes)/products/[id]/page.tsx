import Image from "next/image"

async function getproductDetails(id) {
	const data = await fetch("http://localhost:4000/products/" + id)
	const res = await data.json()

	return res
}

const page = async ({ params }) => {
	const product = await getproductDetails(params.id)
	return (
		// <main className="p-6 max-w-3xl mx-auto">
		// 	<h1 className="text-3xl font-bold mb-4">{product.name}</h1>
		// 	<Image
		// 		src={product.image}
		// 		alt={product.name}
		// 		width={200}
		// 		height={400}
		// 		className="w-full h-96 object-cover rounded mb-4"
		// 	/>
		// 	<p className="text-xl text-gray-800 mb-2">${product.price.toFixed(2)}</p>
		// 	<p className="text-gray-600 mb-2">{product.description}</p>
		// 	<p className="text-sm text-gray-500 mb-2">Category: {product.category}</p>
		// 	<p
		// 		className={`text-sm font-semibold ${
		// 			product.inStock ? "text-green-600" : "text-red-500"
		// 		}`}
		// 	>
		// 		{product.inStock ? "In Stock" : "Out of Stock"}
		// 	</p>
		// </main>

		// <!-- --------- SINGLE PRODUCT DETAILS ---------->
		<>
			<div className="small-container single-product">
				<div className="row">
					<div className="col-2">
						<Image
							src={product.image}
							width={200}
							height={200}
							alt="gallery 1"
							id="product-img"
						/>

						<div className="small-img-row">
							<div className="small-img-col">
								<Image
									width={200}
									height={200}
									src={product.image}
									alt="gallery 1"
									className="small-img"
								/>
							</div>
							<div className="small-img-col">
								<Image
									width={200}
									height={200}
									src={product.image}
									alt="gallery 1"
									className="small-img"
								/>
							</div>
							<div className="small-img-col">
								<Image
									width={200}
									height={200}
									src={product.image}
									alt="gallery 1"
									className="small-img"
								/>
							</div>
							<div className="small-img-col">
								<Image
									width={200}
									height={200}
									src={product.image}
									alt="gallery 1"
									className="small-img"
								/>
							</div>
						</div>
					</div>

					<div className="col-2">
						<p>Home / T-Shirt</p>
						<h1 className="fw-bold">Red Print T-Shirt by HRX</h1>
						<h4 className="fw-bold">$50.00</h4>
						<select>
							<option>Select Size</option>
							<option>XXL</option>
							<option>XL</option>
							<option>Large</option>
							<option>Medium</option>
							<option>Small</option>
						</select>
						{/* <input type="number" value="1" />
						<a href="" className="btn">
							Add to Cart
						</a> */}
						<h3 className="fw-bold">
							Product Details <i className="fa fa-indent"></i>
						</h3>
						<br />
						<p>
							Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea
							quaerat possimus aut iure{" "}
						</p>
					</div>
				</div>
			</div>

			{/* <!-- --------- TITLE --------- --> 	 */}
			<div className="small-container">
				<div className="row row-2">
					<h2 className="fw-bold">Related Products</h2>
					<p>View More</p>
				</div>
			</div>

			{/* <!-- --------- PRODUCT --------- -->     */}
			<main>
				<div className="small-container">
					<div className="row">
						<div className="col-4">
							<Image width={200} height={200} src={product.image} alt="" />
							<h4 className="fw-medium">Red Printed Tshirt</h4>
							<div className="rating">
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-regular fa-star"></i>
							</div>
							<p>$50.00</p>
						</div>
						<div className="col-4">
							<Image width={200} height={200} src={product.image} alt="" />
							<h4 className="fw-medium">Red Printed Tshirt</h4>
							<div className="rating">
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star-half-stroke"></i>
								<i className="fa-regular fa-star"></i>
							</div>
							<p>$50.00</p>
						</div>
						<div className="col-4">
							<Image width={200} height={200} src={product.image} alt="" />
							<h4 className="fw-medium">Red Printed Tshirt</h4>
							<div className="rating">
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-regular fa-star"></i>
								<i className="fa-regular fa-star"></i>
							</div>
							<p>$50.00</p>
						</div>
						<div className="col-4">
							<Image width={200} height={200} src={product.image} alt="" />
							<h4 className="fw-medium">Red Printed Tshirt</h4>
							<div className="rating">
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-solid fa-star"></i>
								<i className="fa-regular fa-star"></i>
							</div>
							<p>$50.00</p>
						</div>
					</div>
				</div>
			</main>
		</>
	)
}

export default page
