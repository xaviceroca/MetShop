import useStore from '../../../store/useStore'

export default function Entrance() {
    const section = useStore((state) => state.section)
    const setSection = useStore((state) => state.setSection)

    if (section !== 0) return null

    return (
        <group position={[0, -2, 0]}>
            <mesh
                position={[0, 1.5, -1.9]}
                onClick={() => setSection(1)}
                onPointerOver={() => document.body.style.cursor = 'pointer'}
                onPointerOut={() => document.body.style.cursor = 'auto'}
            >
                <planeGeometry args={[3, 4]} />
                <meshBasicMaterial visible={false} color="red" opacity={0.5} transparent />
            </mesh>
        </group>
    )
}
