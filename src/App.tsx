import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Sky } from "@react-three/drei";
import { LiquidGlass } from "liquid-glass-web-react";
import Grass from "./components/grass-component/grass";

function PoleScene() {
    return (
        <>
            <Sky
                distance={450000}
                sunPosition={[4, 8, 6]}
                inclination={0.52}
                azimuth={0.25}
                turbidity={3}
                rayleigh={0.75}
                mieCoefficient={0.006}
                mieDirectionalG={0.78}
            />
            <color attach="background" args={["#bfe8ff"]} />
            <Environment preset="city" environmentIntensity={1.6} />
            <ambientLight intensity={1.2} />
            <directionalLight position={[6, 10, 4]} intensity={4} />
            <directionalLight position={[-4, 5, -3]} intensity={1.8} />
            <Grass
                areaShape="circle"
                size={[30, 30]}
                bladeCount={180000}
                terrainSegments={96}
                terrainColor="#071305"
                baseColor="#244719"
                tipColor="#8fdc4f"
                bladeHeight={[0.18, 0.58]}
                bladeWidth={0.0675}
                wind={{
                    strength: 1.15,
                    speed: 0.55,
                    direction: Math.PI / 5,
                    turbulence: 0.48,
                    gustFrequency: 0.32,
                    gustStrength: 1.65,
                }}
                shadows={{
                    castShadow: false,
                    receiveShadow: true,
                    terrainReceiveShadow: true,
                }}
            />
            <mesh position={[0, 4, 0]} castShadow>
                <cylinderGeometry args={[0.12, 0.12, 8, 64]} />
                <meshStandardMaterial
                    color="#f6f8fb"
                    emissive="#ffffff"
                    emissiveIntensity={0.08}
                    envMapIntensity={2.8}
                    metalness={1}
                    roughness={0.08}
                />
            </mesh>
            <OrbitControls
                enablePan={false}
                minDistance={4}
                maxDistance={24}
                minPolarAngle={Math.PI / 6}
                maxPolarAngle={Math.PI / 2 - 0.05}
            />
        </>
    );
}

export default function App() {
    return (
        <main className="relative w-screen h-screen overflow-hidden bg-sky-100">
            <Canvas camera={{ position: [5, 10, 6], fov: 45 }} shadows>
                <PoleScene />
            </Canvas>
            <LiquidGlass
                className="pointer-events-none absolute left-6 top-6 w-[190px]"
                x={0.5}
                y={0.5}
                width={132}
                height={44}
                radius="auto"
                strength={0.08}
                chromaticAberration={0.2}
                glow={0.12}
                edgeHighlight={0.35}
                shadow="0 18px 60px rgba(52, 90, 120, 0.18)"
            >
                <div className="flex h-16 items-center justify-center rounded-full border border-white/55 bg-white/20 px-5 text-sm font-medium tracking-[0.18em] text-slate-700/85 shadow-inner shadow-white/35">
                    POLEPORT
                </div>
            </LiquidGlass>
        </main>
    );
}
