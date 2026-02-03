import { Text } from '@react-three/drei'
import { editable as e } from '@theatre/r3f'
import useStore from '../../../store/useStore'

export default function WomenSection() {
    const section = useStore((state) => state.section)
    const setSection = useStore((state) => state.setSection)
    const setSelectedProduct = useStore((state) => state.setSelectedProduct)

    return (
        <group position={[0, -2, -5]} visible={section !== 4}>
            <e.group theatreKey="WomenGroup" position={[-1.5, 1.32, 7.35]} scale={[0.54, 0.56, 0.71]}>
                <group>
                    <Text
                        position={[0, 2, 0]}
                        fontSize={0.5}
                        color="black"
                        anchorX="center"
                        anchorY="middle"
                        onClick={(e) => { e.stopPropagation(); setSection(3) }}
                        onPointerOver={() => document.body.style.cursor = 'pointer'}
                        onPointerOut={() => document.body.style.cursor = 'auto'}
                    >
                        MUJER
                    </Text>
                    {/* Icons */}
                    <e.mesh theatreKey="WomenIcon1" position={[-0.5, 0.8, 0]} onClick={(e) => { if (section === 3) { e.stopPropagation(); setSelectedProduct({ name: "Vestido Verano", price: "59.99€", category: "Mujer", description: "Ligero y fresco." }) } }} onPointerOver={() => section === 3 && (document.body.style.cursor = 'pointer')} onPointerOut={() => document.body.style.cursor = 'auto'}>
                        <boxGeometry args={[0.4, 0.4, 0.4]} />
                        <meshStandardMaterial color="#FFB7B2" />
                    </e.mesh>
                    <e.mesh theatreKey="WomenIcon2" position={[0, 0.8, 0.4]} onClick={(e) => { if (section === 3) { e.stopPropagation(); setSelectedProduct({ name: "Blusa Seda", price: "69.99€", category: "Mujer", description: "Elegancia natural." }) } }} onPointerOver={() => section === 3 && (document.body.style.cursor = 'pointer')} onPointerOut={() => document.body.style.cursor = 'auto'}>
                        <boxGeometry args={[0.4, 0.4, 0.4]} />
                        <meshStandardMaterial color="#FFDAC1" />
                    </e.mesh>
                    <e.mesh theatreKey="WomenIcon3" position={[0.5, 0.8, 0]} onClick={(e) => { if (section === 3) { e.stopPropagation(); setSelectedProduct({ name: "Falda Plisada", price: "39.99€", category: "Mujer", description: "Movimiento y estilo." }) } }} onPointerOver={() => section === 3 && (document.body.style.cursor = 'pointer')} onPointerOut={() => document.body.style.cursor = 'auto'}>
                        <boxGeometry args={[0.4, 0.4, 0.4]} />
                        <meshStandardMaterial color="#E2F0CB" />
                    </e.mesh>
                </group>
            </e.group>
        </group>
    )
}
