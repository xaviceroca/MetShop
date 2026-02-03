import { Text, PresentationControls, Float } from '@react-three/drei'
import useStore from '../../../store/useStore'
import BlueShirt from '../Common/BlueShirt'

export default function InspectionView() {
    const section = useStore((state) => state.section)
    const setSection = useStore((state) => state.setSection)

    if (section !== 4) return null

    return (
        <group position={[0, 20, 0]}>
            <PresentationControls
                global
                zoom={0.8}
                rotation={[0, -Math.PI / 4, 0]}
                polar={[-Math.PI / 4, Math.PI / 4]}
                azimuth={[-Math.PI / 4, Math.PI / 4]}
            >
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    {/* Shirt on the Left */}
                    <BlueShirt position={[-2, 0, 0]} scale={[2, 2, 2]} />
                </Float>
            </PresentationControls>

            {/* Product Info on the Right */}
            <group position={[2, 1, 0]}>
                <Text position={[0, 0, 0]} fontSize={0.5} color="black" anchorX="left">
                    Camiseta Básica
                </Text>
                <Text position={[0, -0.6, 0]} fontSize={0.3} color="black" anchorX="left" maxWidth={3}>
                    Básico esencial para tu armario.
                </Text>
                <Text position={[0, -1.2, 0]} fontSize={0.4} color="black" anchorX="left" fontWeight="bold">
                    29.99€
                </Text>
            </group>

            {/* Back Button for Inspection */}
            <mesh position={[0, -3, 0]} onClick={() => setSection(2)} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
                <planeGeometry args={[2, 0.5]} />
                <meshBasicMaterial color="black" />
            </mesh>
            <Text position={[0, -3, 0.01]} fontSize={0.3} color="white">
                VOLVER
            </Text>
        </group>
    )
}
