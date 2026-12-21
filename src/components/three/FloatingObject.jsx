import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BufferGeometry, Float32BufferAttribute, Vector3, MathUtils } from 'three'

// A continuous flattened tube around a trefoil. Parallel cross sections twist
// around the tangent to alternate broad satin faces with narrow polished edges.
function ribbon(steps, sides) {
  const points = [],
    indices = [],
    uv = []
  function path(t) {
    const r = 1.96 + 0.49 * Math.cos(3 * t + 0.48)
    return new Vector3(r * Math.cos(2 * t), r * Math.sin(2 * t), 0.66 * Math.sin(3 * t + 0.48))
  }
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * 2 * Math.PI
    const p = path(t)
    const tangent = path(t + 0.001)
      .sub(path(t - 0.001))
      .normalize()
    const a = tangent
      .clone()
      .cross(new Vector3(0, 0, 1))
      .normalize()
    a.applyAxisAngle(tangent, 0.95 * Math.sin(3 * t - 0.25) + 0.32)
    const b = tangent.clone().cross(a)
    for (let j = 0; j < sides; j++) {
      const angle = (j / sides) * 2 * Math.PI
      points.push(
        ...p
          .clone()
          .addScaledVector(a, 0.315 * Math.cos(angle))
          .addScaledVector(b, 0.125 * Math.sin(angle))
          .toArray(),
      )
      uv.push(Math.cos(angle), Math.sin(angle))
      const v = i * sides,
        w = ((i + 1) % steps) * sides,
        k = (j + 1) % sides
      indices.push(v + j, v + k, w + j, v + k, w + k, w + j)
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(points, 3))
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

// Studio softboxes sampled along reflection vectors, without a remote HDR file.
const vertexShader = `
varying vec3 viewNormal;
varying vec2 section;
void main(){
  viewNormal=normalMatrix*normal;
  section=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const fragmentShader = `
varying vec3 viewNormal;
varying vec2 section;
uniform float dark;
float band(float x, float width){return exp(-x*x/width);}
void main(){
  vec3 N=normalize(viewNormal);
  vec3 R=reflect(vec3(0.,0.,-1.),N);
  float key=dot(R,normalize(vec3(.45,.84,.3)));
  float fill=dot(R,normalize(vec3(.6,-.45,.65)));
  vec3 deep=mix(vec3(.014,.043,.43),vec3(.009,.019,.19),dark);
  vec3 blue=mix(vec3(.065,.21,1.),vec3(.10,.27,1.),dark);
  vec3 ice=mix(vec3(.67,.83,1.),vec3(.42,.69,1.),dark);
  vec3 col=mix(deep,blue,.52+.46*sin(4.*key+.8));
  col=mix(col,ice, .84*band(key-.56,.105)+.045);
  col+=vec3(.48,.56,.9)*band(key-.67,.006);
  col+=vec3(.22,.29,.48)*band(fill+.65,.06);
  col+=vec3(.63,.75,1.)*band(fill+.74,.004);
  col+=vec3(.082,.055,.23)*band(key+.69,.079);
  col+=vec3(.48,.6,1.)*pow(1.-abs(N.z),3.);
  col*=.81+.19*section.y;
  col+=.008*sin(section.x*165.);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}`

export default function FloatingObject({ dark, pointer, reduced, small }) {
  const geometry = useMemo(() => (small ? ribbon(160, 20) : ribbon(300, 36)), [small])
  useEffect(() => () => geometry.dispose(), [geometry])
  const uniforms = useMemo(() => ({ dark: { value: dark ? 1 : 0 } }), [dark])
  const group = useRef()
  useFrame((_, dt) => {
    if (reduced) return
    const rotation = group.current.rotation
    rotation.z += Math.min(dt, 0.05) * 0.047
    rotation.x = MathUtils.damp(rotation.x, pointer.current[1] * 0.46, 4, dt)
    rotation.y = MathUtils.damp(rotation.y, pointer.current[0] * 0.46, 4, dt)
  })
  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <shaderMaterial {...{ vertexShader, fragmentShader, uniforms }} />
      </mesh>
    </group>
  )
}
