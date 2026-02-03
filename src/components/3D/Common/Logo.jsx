import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { SkeletonUtils } from 'three-stdlib'
import logoModel from '../../../assets/models/logo.glb'

export default function Logo({ position, scale }) {
    const { scene } = useGLTF(logoModel)
    const clone = useMemo(() => SkeletonUtils.clone(scene), [scene])
    const ref = useRef()

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.y += delta * 0.5
        }
    })

    return (
        <group position={position} scale={scale}>
            <primitive object={clone} ref={ref} />
        </group>
    )
}
