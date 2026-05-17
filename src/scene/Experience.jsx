import { OrbitControls, Stage, useGLTF } from "@react-three/drei"
import Chicken from './Chicken.jsx'

export default function Experience()
{
    const { nodes } = useGLTF('../minecraft_chicken1.glb')
    return <>
        <directionalLight position={[0.7, 0.3, 1.1]} intensity={2.5} />
        <Stage
            intensity={5}
            environment="city"
            shadows={{
                type: 'contact',
                opacity: 0.5,
                blur: 1.0,
            }}
            adjustCamera={false}
        >   
            <Chicken color="grey" position-x={4} />
            <Chicken color="white" position-x={12}/>
            <Chicken color="#C08A61" position-x={20} />
            <Chicken color="grey" position-x={-20} />
            <Chicken color="white" position-x={-12}/>
            <Chicken color="#C08A61" position-x={-4} />
            
        </Stage>
    </>
}