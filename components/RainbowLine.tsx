'use client';

import { useEffect, useRef } from 'react';
import { LINE_HEIGHT, lineAt, lineClock, lineFit, lineTop } from '@/lib/line';
import { afterLoad } from '@/lib/afterLoad';
import styles from './RainbowLine.module.css';

const STEP = 0.01; // time added each frame

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`;

// From the build guide. The - 0.045 and * 1.5 remove the grey haze, so only the line glows.
const FRAGMENT = `
precision highp float;
uniform vec2 resolution;
uniform float time, xScale, yScale, distortion;
void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);
  float d = length(p) * distortion;
  float rx = p.x * (1.0 + d), gx = p.x, bx = p.x * (1.0 - d);
  float r = max(0.016 / abs(p.y + sin((rx + time) * xScale) * yScale) - 0.045, 0.0) * 1.5;
  float g = max(0.016 / abs(p.y + sin((gx + time) * xScale) * yScale) - 0.045, 0.0) * 1.5;
  float b = max(0.016 / abs(p.y + sin((bx + time) * xScale) * yScale) - 0.045, 0.0) * 1.5;
  gl_FragColor = vec4(r, g, b, 1.0);
}`;

type Draw = (width: number, height: number) => void;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/** Sets up the shader on a full-screen quad. Returns null when WebGL isn't available. */
function webglDraw(canvas: HTMLCanvasElement): Draw | null {
  const gl = canvas.getContext('webgl');
  if (!gl) return null;
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform1f(at('xScale'), 1.0);
  gl.uniform1f(at('distortion'), 0.05);
  const resolution = at('resolution');
  const time = at('time');
  const yScale = at('yScale');

  return (width, height) => {
    gl.viewport(0, 0, width, height);
    gl.uniform2f(resolution, width, height);
    gl.uniform1f(time, lineClock.t);
    gl.uniform1f(yScale, lineFit.wave);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

/** No WebGL: three glowing strokes (red, green, blue) along the same curve the physics uses. */
function canvasDraw(canvas: HTMLCanvasElement): Draw {
  const ctx = canvas.getContext('2d')!;
  return (width) => {
    const w = canvas.clientWidth;
    const dpr = width / w;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, LINE_HEIGHT);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 2;
    ctx.shadowBlur = 14;
    ['#ff3b3b', '#3bff6a', '#3b7bff'].forEach((colour, i) => {
      ctx.strokeStyle = ctx.shadowColor = colour;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y = lineAt(w, x, lineClock.t).y - lineTop() + (i - 1) * 1.5; // hero coords to canvas coords
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
  };
}

/** The moving rainbow line behind the name. Stops moving for people who ask for reduced motion. */
export function RainbowLine() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const draw = webglDraw(canvas) ?? canvasDraw(canvas);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw(canvas.width, canvas.height);
    };
    const tick = () => {
      if (!still.matches) lineClock.t += STEP;
      if (canvas.style.top !== `${lineTop()}px`) canvas.style.top = `${lineTop()}px`;
      draw(canvas.width, canvas.height);
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    // Off screen: stop drawing, so it doesn't use battery.
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });

    resize();
    window.addEventListener('resize', resize);
    const cancelStart = afterLoad(() => {
      watch.observe(canvas);
      frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelStart();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      watch.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={styles.line} aria-hidden="true" />;
}
