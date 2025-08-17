import "./globals.css"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import { Suspense } from "react"
import Loading from "./loading"

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang="en">
			<body>
				<Navbar />
				<Suspense fallback={<Loading />}>{children}</Suspense>
				<Footer />
			</body>
		</html>
	)
}
