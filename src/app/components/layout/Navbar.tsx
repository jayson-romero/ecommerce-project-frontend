import Link from "next/link"

const Navbar = () => {
	return (
		<nav>
			<Link href="/products">products</Link>
			<Link href="/cart">cart</Link>
			<Link href="/checkout">checkout</Link>
			<Link href="/profile">profile</Link>
		</nav>
	)
}

export default Navbar
