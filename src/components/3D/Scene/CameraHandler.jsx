import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import gsap from 'gsap'
import useStore from '../../../store/useStore'

export default function CameraHandler() {
    const section = useStore((state) => state.section)
    const { camera } = useThree()

    useEffect(() => {
        const tl = gsap.timeline()

        if (section === 0) {
            // Entrance
            tl.to(camera.position, { x: 0, y: 0, z: 10, duration: 2, ease: "power2.inOut" })
                .to(camera.rotation, { x: 0, y: 0, z: 0, duration: 2, ease: "power2.inOut" }, "<")
        } else if (section === 1) {
            // Main Hall (Inside)
            tl.to(camera.position, { x: 0, y: 0, z: 6, duration: 2, ease: "power2.inOut" })
                .to(camera.rotation, { x: 0, y: 0, z: 0, duration: 2, ease: "power2.inOut" }, "<")
        } else if (section === 2) {
            // Men's View (Rotate Right)
            tl.to(camera.position, { x: 1, y: 0, z: 2.90, duration: 2, ease: "power2.inOut" })
                .to(camera.rotation, { x: 0, y: -1.6000000000000008, z: 0, duration: 2, ease: "power2.inOut" }, "<")
        } else if (section === 3) {
            // Women's View (Rotate Left)
            tl.to(camera.position, { x: 0, y: 0, z: 5, duration: 2, ease: "power2.inOut" })
                .to(camera.rotation, { x: 0, y: 0.5, z: 0, duration: 2, ease: "power2.inOut" }, "<")
        } else if (section === 4) {
            // Product Inspection View (High up in "void")
            tl.to(camera.position, { x: 0, y: 20, z: 10, duration: 1.5, ease: "power2.inOut" })
                .to(camera.rotation, { x: 0, y: 0, z: 0, duration: 1.5, ease: "power2.inOut" }, "<")
        }

    }, [section, camera])

    return <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
}
