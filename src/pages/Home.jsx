import useStore from '../store/useStore'

export default function Home() {
    const section = useStore((state) => state.section)

    return (
        <div className="w-full h-screen flex flex-col justify-between p-8 pointer-events-none">
            <header className="pointer-events-auto">
            </header>

            <main className="flex-1 flex items-center justify-center">
                {/* Show only when outside (section 0) */}
                {section === 0 && (
                    <div className="pointer-events-auto bg-white/50 backdrop-blur-sm p-4 rounded-lg animate-pulse">
                        <p className="text-sm uppercase tracking-wide font-bold">Haz clic en la puerta para entrar</p>
                    </div>
                )}
            </main>

            <footer className="pointer-events-auto">
                <p className="text-xs text-gray-500">© 2026 MetaShop Inc.</p>
            </footer>
        </div>
    )
}
