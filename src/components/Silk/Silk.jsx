/* eslint-disable react/no-unknown-property */
import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';

// Helper to convert hex to rgb array
const hexToRgb = hex => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return [0.1, 0.1, 0.3]; // Default dark blueish
    return [parseInt(result[1], 16) / 255, parseInt(result[2], 16) / 255, parseInt(result[3], 16) / 255];
};

const vertex = `#version 300 es
precision highp float;
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragment = `#version 300 es
precision highp float;
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 uMouse;
uniform vec3 uColor;
uniform float uSpeed;
uniform float uScale;
uniform float uRotation;
uniform float uNoiseIntensity;

out vec4 fragColor;

// Simplex 2D noise
vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
           -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
  + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// Rotation matrix
mat2 rotate2d(float angle){
    return mat2(cos(angle), -sin(angle),
                sin(angle), cos(angle));
}

void main() {
    vec2 uv = gl_FragCoord.xy / iResolution.xy;
    
    // Mouse Interaction
    // Push effect: distort p based on mouse distance
    vec2 mouse = uMouse;
    vec2 distVec = uv - mouse;
    float dist = length(distVec);
    // Aspect ratio correction for circular interaction if needed, but simple is fine.
    
    // Interaction strength
    float interact = smoothstep(0.4, 0.0, dist); 
    
    // Scale and Rotate base coordinates
    vec2 p = (uv - 0.5) * uScale;
    p = rotate2d(uRotation) * p;
    p += 0.5;
    
    // Apply mouse distortion to domain
    p -= distVec * interact * 0.5;

    // Time
    float t = iTime * uSpeed * 0.2;

    // Pattern - Domain Warping for silk effect
    // q = noise(p + t)
    float q = snoise(p * 3.0 + vec2(t * 0.1, t * 0.2));
    
    // r = noise(p + q + t)
    // mix displacement
    vec2 r = vec2(
        snoise(p + q + vec2(1.7, 9.2) + 0.15 * t),
        snoise(p + q + vec2(8.3, 2.8) + 0.126 * t)
    );

    // Final noise value
    float f = snoise(p + r * uNoiseIntensity);

    // Color mixing
    vec3 col = uColor;
    
    // Shadows:
    float shadow = smoothstep(0.0, -1.0, f);
    col = mix(col, col * 0.2, shadow * 0.8);
    
    // Highlights:
    float highlight = smoothstep(0.0, 1.0, f);
    col = mix(col, col * 1.8 + vec3(0.1), highlight * 0.6); // Add tint of white
    
    fragColor = vec4(col, 1.0);
}
`;

const Silk = ({
    speed = 20,
    scale = 1,
    color = '#231c54',
    noiseIntensity = 0.5,
    rotation = 1.5,
    style = {}
}) => {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const containerEl = containerRef.current;

        const rgb = hexToRgb(color);

        const renderer = new Renderer({
            alpha: true,
            antialias: false,
            dpr: Math.min(window.devicePixelRatio || 1, 2)
        });
        const gl = renderer.gl;
        const canvas = gl.canvas;
        canvas.style.display = 'block';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        containerRef.current.appendChild(canvas);

        const geometry = new Triangle(gl);

        const program = new Program(gl, {
            vertex,
            fragment,
            uniforms: {
                iTime: { value: 0 },
                iResolution: { value: new Float32Array([1, 1]) },
                uMouse: { value: new Float32Array([0.5, 0.5]) },
                uColor: { value: new Float32Array(rgb) },
                uSpeed: { value: speed * 0.1 },
                uScale: { value: scale },
                uRotation: { value: rotation },
                uNoiseIntensity: { value: noiseIntensity }
            }
        });

        const mesh = new Mesh(gl, { geometry, program });

        const setSize = () => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            renderer.setSize(rect.width, rect.height);
            program.uniforms.iResolution.value[0] = gl.drawingBufferWidth;
            program.uniforms.iResolution.value[1] = gl.drawingBufferHeight;
        };

        const ro = new ResizeObserver(setSize);
        ro.observe(containerEl);
        setSize();

        // Mouse interaction
        const handleMouseMove = (e) => {
            // Normalize mouse position to 0-1
            // Use window size for full-screen background effect
            const x = e.clientX / window.innerWidth;
            const y = 1.0 - (e.clientY / window.innerHeight); // Flip Y for GL
            program.uniforms.uMouse.value[0] = x;
            program.uniforms.uMouse.value[1] = y;
        };
        window.addEventListener('mousemove', handleMouseMove);

        let raf = 0;
        const t0 = performance.now();
        const loop = t => {
            program.uniforms.iTime.value = (t - t0) * 0.001;
            renderer.render({ scene: mesh });
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            window.removeEventListener('mousemove', handleMouseMove);
            try {
                containerEl?.removeChild(canvas);
            } catch (e) { console.warn(e); }
        };
    }, [color, speed, scale, rotation, noiseIntensity]);

    return <div ref={containerRef} style={{ width: '100%', height: '100%', ...style }} />;
};

export default Silk;
