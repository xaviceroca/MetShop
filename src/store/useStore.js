import { create } from 'zustand'

const useStore = create((set) => ({
    section: 0, // 0: Entrance (Outside), 1: Main Hall (Inside), 2: Men, 3: Women, 4: Fitting Room
    setSection: (section) => set({ section }),
    cart: [],
    addToCart: (item) => set((state) => ({ cart: [...state.cart, item] })),
    selectedProduct: null,
    setSelectedProduct: (product) => set({ selectedProduct: product }),
}))

export default useStore
