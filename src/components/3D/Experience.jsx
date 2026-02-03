import { ContactShadows } from '@react-three/drei'
import CameraHandler from './Scene/CameraHandler'
import Lights from './Scene/Lights'
import StoreModel from './Store/StoreModel'
import Logo from './Common/Logo'
import Entrance from './Sections/Entrance'
import MainHall from './Sections/MainHall'
import MenSection from './Sections/MenSection'
import WomenSection from './Sections/WomenSection'
import InspectionView from './Sections/InspectionView'

export default function Experience() {
    return (
        <>
            <CameraHandler />
            <Lights />
            <StoreModel />

            {/* --- STUDIO FLOOR & SHADOWS --- */}
            <ContactShadows position={[0, -2, 0]} resolution={1024} scale={50} blur={2.5} opacity={0.5} far={10} color="#000000" />

            {/* Global Decor (Logos) - Offset matched to original [0, -2, 0] parent */}
            <group position={[0, -2, 0]}>
                <Logo position={[0, 4.08, 4.04]} scale={0.5} />
                <Logo position={[0, 1.99, 4.48]} scale={[0.1, 0.1, 0.02]} />
            </group>

            {/* Sections */}
            <Entrance />
            <MainHall />
            <MenSection />
            <WomenSection />
            <InspectionView />
        </>
    )
}
