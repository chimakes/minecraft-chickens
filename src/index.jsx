import { createRoot } from 'react-dom/client'
import './style.css'
import { Canvas } from '@react-three/fiber'
import Experience from './scene/Experience.jsx'

const root = createRoot(document.querySelector('#root'))

root.render(
    <Canvas
        orthographic
        camera={{
            position: [0, 1.0, 6],
            zoom: 20
        }}
    >
        <Experience />
    </Canvas>
)