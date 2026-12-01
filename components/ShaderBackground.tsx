'use client';

import { useEffect, useRef } from 'react';
import { gsap, prefersReduced, isMobile } from '@/lib/gsap';

const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform float s;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;vec2 p=uv*vec2(asp,1.)*1.5;p.y-=s;
  vec2 mp=m*vec2(asp,1.)*1.5;mp.y-=s;float d=length(p-mp);
  vec2 q=vec2(fbm(p+t*.04),fbm(p+vec2(5.2,1.3)-t*.035));
  float w=fbm(p+2.2*q+.5*exp(-d*1.8));
  vec3 cream=vec3(1.,.973,.933),peach=vec3(1.,.71,.604),butter=vec3(1.,.847,.42),lilac=vec3(.788,.714,1.),mint=vec3(.659,.902,.812);
  vec3 c=cream;
  c=mix(c,peach,smoothstep(.45,.85,w)*.5);
  c=mix(c,lilac,smoothstep(.5,.9,q.x)*.45);
  c=mix(c,butter,smoothstep(.55,.95,q.y)*.3);
  c=mix(c,mint,smoothstep(.62,.95,w*q.y*1.7)*.4);
  c=mix(c,cream,.38+.12*exp(-d*3.));
  gl_FragColor=vec4(c,1.);}`;

/** Watercolor fbm shader that drifts with time, scroll and the pointer. Rendered at reduced resolution. */
export default function ShaderBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const mk = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {
      r: gl.getUniformLocation(pr, 'r'),
      t: gl.getUniformLocation(pr, 't'),
      m: gl.getUniformLocation(pr, 'm'),
      s: gl.getUniformLocation(pr, 's'),
    };
    const reduce = prefersReduced();
    const scale = isMobile() ? 0.35 : 0.5;
    const resize = () => {
      c.width = Math.round(innerWidth * scale);
      c.height = Math.round(innerHeight * scale);
      gl.viewport(0, 0, c.width, c.height);
    };
    resize();
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / innerWidth;
      mouse.ty = 1 - e.clientY / innerHeight;
    };
    let time = 0;
    const draw = (_t: number, dt: number) => {
      if (document.hidden) return;
      time += reduce ? 0 : dt / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform2f(U.r, c.width, c.height);
      gl.uniform1f(U.t, time);
      gl.uniform2f(U.m, mouse.x, mouse.y);
      gl.uniform1f(U.s, (scrollY / innerHeight) * 0.35);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    addEventListener('resize', resize);
    addEventListener('pointermove', onMove);
    gsap.ticker.add(draw);
    draw(0, 0);
    return () => {
      removeEventListener('resize', resize);
      removeEventListener('pointermove', onMove);
      gsap.ticker.remove(draw);
    };
  }, []);

  return <canvas id="bg" ref={ref} aria-hidden="true" />;
}
