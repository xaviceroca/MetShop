import { useGLTF } from '@react-three/drei'
import metashopModel from '../../../assets/models/metashop.glb'

export default function StoreModel() {
    const { scene: storeScene } = useGLTF(metashopModel)

    return (
        <group position={[0, 0.2, 5]}>
            <primitive object={storeScene} scale={1} />
        </group>
    )
}
