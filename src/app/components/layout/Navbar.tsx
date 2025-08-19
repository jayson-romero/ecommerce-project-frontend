import Link from "next/link"
import Image from "next/image"
// images
import logo from "../../../../public/images/logo.png"
import cart_logo from "../../../../public/images/cart.png"
import menu from "../../../../public/images//menu.png"
const Navbar = () => {
	return (
		<div className="navbar">
			<div className="logo">
				<a href="index.html">
					<Image src={logo} alt="Logo" width={125} height={125} />
				</a>
			</div>
			<nav>
				<ul role="list" id="MenuItems" className="">
					<li>
						<Link href={`/`}>Home</Link>
					</li>
					<li>
						<Link href="/products">products</Link>
					</li>

					<li>
						<Link href="/profile">profile</Link>
					</li>
				</ul>
			</nav>
			<input
				className="search-input"
				type="text"
				// onChange={handleInputChange}
				// value={query}
				placeholder="Enter your search shoes."
			/>

			<Link href="/cart">
				<Image src={cart_logo} alt="cart icon" width={30} height={30} />
			</Link>
			<Image src={menu} alt="Menu icon" className="menu-icon" />
		</div>
	)
}

export default Navbar
