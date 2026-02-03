import useStore from '../../store/useStore'

export default function BackButton() {
    const section = useStore((state) => state.section)
    const setSection = useStore((state) => state.setSection)

    // Hidden in Entrance (0)
    if (section === 0) return null

    const handleBack = () => {
        if (section === 4) {
            setSection(2) // Inspection -> Men
        } else if (section === 2 || section === 3) {
            setSection(1) // Men/Women -> Hall
        } else if (section === 1) {
            setSection(0) // Hall -> Entrance
        }
    }

    return (
        <div className="fixed bottom-10 right-10 pointer-events-auto">
            <button
                onClick={handleBack}
                className="bg-black text-white px-6 py-3 rounded-full font-bold text-sm tracking-widest hover:bg-gray-800 transition-colors shadow-lg"
            >
                VOLVER
            </button>
        </div>
    )
}
