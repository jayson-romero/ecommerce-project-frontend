// src/components/ui/Loader.tsx
const Loader = () => {
	return (
		<div className="flex justify-center items-center py-10">
			<div className="animate-spin h-10 w-10 border-t-4 border-blue-500 border-solid rounded-full" />
		</div>
	)
}

export default Loader
