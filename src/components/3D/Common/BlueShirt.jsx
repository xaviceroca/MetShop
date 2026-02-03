import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { SkeletonUtils } from 'three-stdlib'
import camiazulModel from '../../../assets/models/camiazul.glb'

export default function BlueShirt({ position, scale, onClick, onPointerOver, onPointerOut }) {
    const { scene } = useGLTF(camiazulModel)
    const clone = useMemo(() => SkeletonUtils.clone(scene), [scene])

    return (
        <group position={position} scale={scale} onClick={onClick} onPointerOver={onPointerOver} onPointerOut={onPointerOut}>
            <primitive object={clone} />
        </group>
    )
}
