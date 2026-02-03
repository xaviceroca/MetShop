import useStore from '../../store/useStore'

export default function ProductOverlay() {
    const selectedProduct = useStore((state) => state.selectedProduct)
    const setSelectedProduct = useStore((state) => state.setSelectedProduct)

    if (!selectedProduct) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm pointer-events-auto">
            <div className="bg-white p-8 rounded-2xl max-w-md w-full shadow-2xl relative animate-fadeIn">

                <button
                    onClick={() => setSelectedProduct(null)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <h2 className="text-3xl font-bold mb-2 text-gray-900">{selectedProduct.name}</h2>
                <p className="text-gray-500 mb-6 uppercase tracking-wider text-sm">{selectedProduct.category}</p>

                <div className="bg-gray-100 rounded-xl h-48 mb-6 flex items-center justify-center">
                    {/* Placeholder for Product Image */}
                    <span className="text-4xl">👕</span>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                    {selectedProduct.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-black">{selectedProduct.price}</span>
                    <button className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors font-medium">
                        Añadir al carrito
                    </button>
                </div>

            </div>
        </div>
    )
}
