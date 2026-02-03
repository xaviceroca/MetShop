import { Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

export default function Lights() {
    return (
        <>
            <Environment preset="city" environmentIntensity={0.7} />
            <color attach="background" args={['#ffffff']} />
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 10, 5]} intensity={1} shadow-bias={-0.0001} />

            {/* Post-Processing: Subtle Bloom */}
            <EffectComposer disableNormalPass>
                <Bloom luminanceThreshold={1} mipmapBlur intensity={0.5} radius={0.5} />
            </EffectComposer>
        </>
    )
}
