import useStore from '../../../store/useStore'

export default function MainHall() {
    const section = useStore((state) => state.section)
    const setSection = useStore((state) => state.setSection)

    // Back to Hall logic - Visible in Hall (1), Men (2), Women (3), but NOT Entrance (0) or Inspection (4)
    return (
        <group position={[0, -2, -5]} visible={section !== 0 && section !== 4}>
            <mesh position={[0, 2, 8]} rotation={[0, Math.PI, 0]} onClick={() => setSection(0)}>
                <planeGeometry args={[4, 4]} />
                <meshBasicMaterial visible={false} />
            </mesh>
        </group>
    )
}
