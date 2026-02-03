import { Text } from '@react-three/drei'
import { editable as e } from '@theatre/r3f'
import useStore from '../../../store/useStore'
import BlueShirt from '../Common/BlueShirt'

export default function MenSection() {
    const section = useStore((state) => state.section)
    const setSection = useStore((state) => state.setSection)
    const setSelectedProduct = useStore((state) => state.setSelectedProduct)

    return (
        <group position={[0, -2, -5]} visible={section !== 4}>
            <e.group theatreKey="MenGroup" position={[1.5, 1.43, 7.3]} scale={[0.5, 0.53, 0.97]}>
                <group>
                    <Text
                        position={[0, 2, 0]}
                        fontSize={0.5}
                        color="black"
                        anchorX="center"
                        anchorY="middle"
                        onClick={(e) => { e.stopPropagation(); setSection(2) }}
                        onPointerOver={() => document.body.style.cursor = 'pointer'}
                        onPointerOut={() => document.body.style.cursor = 'auto'}
                    >
                        HOMBRE
                    </Text>

                    {/* Icons */}
                    <e.group
                        theatreKey="MenIcon1"
                        position={[-0.62, 0.98, 0]}
                        scale={[0.8, 0.8, 0.8]}
                        onClick={(e) => {
                            if (section === 2) {
                                e.stopPropagation();
                                setSection(4);
                            }
                        }}
                        onPointerOver={() => section === 2 && (document.body.style.cursor = 'pointer')}
                        onPointerOut={() => document.body.style.cursor = 'auto'}
                    >
                        <BlueShirt />
                    </e.group>

                    <e.mesh theatreKey="MenIcon2" position={[0, 0.8, 0.4]} onClick={(e) => { if (section === 2) { e.stopPropagation(); setSelectedProduct({ name: "Chaqueta Denim", price: "89.99€", category: "Hombre", description: "Estilo atemporal." }) } }} onPointerOver={() => section === 2 && (document.body.style.cursor = 'pointer')} onPointerOut={() => document.body.style.cursor = 'auto'}>
                        <boxGeometry args={[0.4, 0.4, 0.4]} />
                        <meshStandardMaterial color="#C7CEEA" />
                    </e.mesh>

                    <e.mesh theatreKey="MenIcon3" position={[0.5, 0.8, 0]} onClick={(e) => { if (section === 2) { e.stopPropagation(); setSelectedProduct({ name: "Pantalón Chino", price: "49.99€", category: "Hombre", description: "Comodidad diaria." }) } }} onPointerOver={() => section === 2 && (document.body.style.cursor = 'pointer')} onPointerOut={() => document.body.style.cursor = 'auto'}>
                        <boxGeometry args={[0.4, 0.4, 0.4]} />
                        <meshStandardMaterial color="#FF9AA2" />
                    </e.mesh>
                </group>
            </e.group>
        </group>
    )
}
