import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const R = (a: number, b: number) => Math.random() * (b - a) + a;

/* ── RUNE SPRITES ── */
const GLYPHS = ["⚔","◆","⛧","✦","◈","⚜","✧","◇","⟁","⚡","☽","✩"];

function runeTexture(glyph: string): THREE.Texture {
  const s = 128, cv = document.createElement("canvas");
  cv.width = cv.height = s;
  const ctx = cv.getContext("2d")!;
  const g = ctx.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);
  g.addColorStop(0,"rgba(185,28,28,0.2)"); g.addColorStop(1,"rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.fillRect(0,0,s,s);
  ctx.fillStyle = "rgba(220,38,38,0.84)";
  ctx.font = `bold ${Math.round(s*0.52)}px serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(220,38,38,0.88)"; ctx.shadowBlur = 14;
  ctx.fillText(glyph, s/2, s/2);
  return new THREE.CanvasTexture(cv);
}

function buildRunes(count = 26): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const mat = new THREE.SpriteMaterial({
      map: runeTexture(GLYPHS[i % GLYPHS.length]),
      transparent: true, opacity: R(0.22, 0.6),
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    const r = R(2.0, 6.0), theta = R(0, Math.PI*2), phi = R(0.18, Math.PI-0.18);
    sp.position.set(r*Math.sin(phi)*Math.cos(theta), r*Math.cos(phi)*0.5, r*Math.sin(phi)*Math.sin(theta));
    const sz = R(0.26, 0.62); sp.scale.set(sz, sz, 1);
    (sp as any)._d = { speed: R(0.16,0.52), phase: R(0,Math.PI*2), rot: R(-0.009,0.009), amp: R(0.08,0.24), y0: sp.position.y, pp: R(0,Math.PI*2) };
    g.add(sp);
  }
  return g;
}

/* ── EMBERS ── */
function buildEmbers(count = 340) {
  const pos = new Float32Array(count * 3);
  const vels: any[] = [];
  for (let i = 0; i < count; i++) {
    const r = R(0.3,3.5), t = R(0,Math.PI*2);
    pos[i*3]   = Math.cos(t)*r + R(-0.3,0.3);
    pos[i*3+1] = R(-2.0,-0.3);
    pos[i*3+2] = Math.sin(t)*r + R(-0.3,0.3);
    vels.push({ vx:R(-0.004,0.004), vy:R(0.007,0.024), vz:R(-0.004,0.004), life:R(0,1), maxLife:R(0.6,1.3) });
  }
  const ec = document.createElement("canvas"); ec.width = ec.height = 32;
  const ex = ec.getContext("2d")!;
  const eg = ex.createRadialGradient(16,16,0,16,16,16);
  eg.addColorStop(0,"rgba(255,130,30,1)"); eg.addColorStop(0.4,"rgba(200,40,10,0.6)"); eg.addColorStop(1,"rgba(0,0,0,0)");
  ex.fillStyle = eg; ex.fillRect(0,0,32,32);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos,3));
  const mat = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(ec), size:0.055, transparent:true, opacity:0.82, blending:THREE.AdditiveBlending, depthWrite:false, sizeAttenuation:true });
  return { pts: new THREE.Points(geo,mat), vels };
}

/* ── SWORD ── */
function buildSword(): THREE.Group {
  const grp = new THREE.Group();
  const mkm = () => new THREE.MeshBasicMaterial({ color:0xdc2626, transparent:true, opacity:0, blending:THREE.AdditiveBlending });
  const blade  = new THREE.Mesh(new THREE.BoxGeometry(0.06,2.5,0.04),  mkm()); blade.position.y =  0.65; grp.add(blade);
  const guard  = new THREE.Mesh(new THREE.BoxGeometry(0.72,0.07,0.05), mkm()); guard.position.y = -0.58; grp.add(guard);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.09,0.56,0.07), mkm()); handle.position.y = -1.0;  grp.add(handle);
  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.10,10,10),  mkm()); pommel.position.y = -1.34; grp.add(pommel);
  // cross guard end caps
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.055,8,8), mkm());
  const cap2 = cap.clone();
  cap.position.set( 0.36,-0.58,0); cap2.position.set(-0.36,-0.58,0);
  grp.add(cap, cap2);
  // glow sprite behind blade
  const gc = document.createElement("canvas"); gc.width=64; gc.height=256;
  const gx = gc.getContext("2d")!;
  const gg = gx.createRadialGradient(32,128,0,32,128,72);
  gg.addColorStop(0,"rgba(185,28,28,0.55)"); gg.addColorStop(0.5,"rgba(120,10,10,0.2)"); gg.addColorStop(1,"rgba(0,0,0,0)");
  gx.fillStyle = gg; gx.fillRect(0,0,64,256);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map:new THREE.CanvasTexture(gc), transparent:true, opacity:0, blending:THREE.AdditiveBlending, depthWrite:false }));
  glow.scale.set(1.4,5.2,1); (glow as any)._isGlow=true; grp.add(glow);
  grp.rotation.z = 0.06;
  return grp;
}

/* ── FOG ── */
function buildFog(scene: THREE.Scene) {
  const fc = document.createElement("canvas"); fc.width = fc.height = 256;
  const fx = fc.getContext("2d")!;
  const fg = fx.createRadialGradient(128,128,0,128,128,128);
  fg.addColorStop(0,"rgba(80,5,5,0.42)"); fg.addColorStop(0.5,"rgba(40,0,0,0.16)"); fg.addColorStop(1,"rgba(0,0,0,0)");
  fx.fillStyle = fg; fx.fillRect(0,0,256,256);
  const tex = new THREE.CanvasTexture(fc);
  for (let i=0;i<7;i++){
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map:tex, transparent:true, opacity:R(0.05,0.13), blending:THREE.AdditiveBlending, depthWrite:false }));
    sp.position.set(R(-3.5,3.5),R(-2.8,-0.4),R(-2.5,2.5));
    const s=R(2.8,5.5); sp.scale.set(s,s,1);
    (sp as any)._dx=R(-0.0018,0.0018); (sp as any)._dy=R(0.0008,0.0025);
    scene.add(sp);
  }
}

/* ── MAGIC PARTICLES (orbiting ring) ── */
function buildOrbitRing(): THREE.Points {
  const N = 80;
  const pos = new Float32Array(N*3);
  for (let i=0;i<N;i++){
    const a = (i/N)*Math.PI*2;
    const r = R(2.2,2.6);
    pos[i*3]   = Math.cos(a)*r;
    pos[i*3+1] = R(-0.15,0.15);
    pos[i*3+2] = Math.sin(a)*r;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos,3));
  const mat = new THREE.PointsMaterial({ color:0xef4444, size:0.04, transparent:true, opacity:0.55, blending:THREE.AdditiveBlending, depthWrite:false });
  return new THREE.Points(geo, mat);
}

/* ── COMPONENT ── */
const Scene = () => {
  const divRef = useRef<HTMLDivElement|null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer|null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera|null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(()=>{
    const container = divRef.current;
    if (!container) return;
    
    // Ensure container has size before measuring
    const getContainerSize = () => {
      let W = container.clientWidth;
      let H = container.clientHeight;
      
      // Fallback to window size if container hasn't rendered yet
      if (W === 0 || H === 0) {
        W = window.innerWidth;
        H = window.innerHeight;
      }
      
      return { W, H };
    };
    
    const { W, H } = getContainerSize();

    const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, preserveDrawingBuffer: false });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.zIndex = "1";
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, W/H, 0.01, 100);
    camera.position.set(0, 0, 8.5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Build objects
    const runes = buildRunes();
    scene.add(runes);

    const { pts: embers, vels } = buildEmbers();
    scene.add(embers);

    const sword = buildSword();
    scene.add(sword);
    const swordParts = [...sword.children] as any[];

    buildFog(scene);

    const orbit = buildOrbitRing();
    scene.add(orbit);

    // BG glow
    const bc = document.createElement("canvas"); bc.width=bc.height=256;
    const bx = bc.getContext("2d")!;
    const bg = bx.createRadialGradient(128,128,0,128,128,128);
    bg.addColorStop(0,"rgba(120,8,8,0.28)"); bg.addColorStop(0.4,"rgba(80,0,0,0.12)"); bg.addColorStop(1,"rgba(0,0,0,0)");
    bx.fillStyle=bg; bx.fillRect(0,0,256,256);
    const bgGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map:new THREE.CanvasTexture(bc), transparent:true, opacity:0.75, blending:THREE.AdditiveBlending, depthWrite:false }));
    bgGlow.scale.set(12,12,1); bgGlow.position.z=-2.5; scene.add(bgGlow);

    scene.add(new THREE.AmbientLight(0x200000, 2));
    const redLight = new THREE.PointLight(0xdc2626, 0, 9, 2);
    redLight.position.set(0,0.5,2); scene.add(redLight);

    // Mouse
    let tRX=0, tRY=0, cRX=0, cRY=0;
    const onMM = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight*0.6) return;
      tRY = ((e.clientX/window.innerWidth)*2-1)*0.38;
      tRX = -((e.clientY/window.innerHeight)*2-1)*0.19;
    };
    document.addEventListener("mousemove", onMM);

    const onResize = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      if (camera && renderer) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }
    };
    window.addEventListener("resize", onResize);

    // Start reveal after short delay
    const revealTimeout = setTimeout(() => setRevealed(true), 800);

    // Animate
    const clock = new THREE.Clock();
    let raf: number;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = clock.getDelta();
      const el = clock.elapsedTime;

      cRX += (tRX-cRX)*0.05;
      cRY += (tRY-cRY)*0.05;
      scene.rotation.x = cRX;
      scene.rotation.y = cRY;

      // Runes
      runes.children.forEach((ch) => {
        const d=(ch as any)._d; if(!d) return;
        ch.position.y = d.y0 + Math.sin(el*d.speed+d.phase)*d.amp;
        (ch as any).material.opacity = 0.22+0.38*Math.abs(Math.sin(el*0.38+d.pp));
        ch.rotation.z += d.rot;
      });
      runes.rotation.y += 0.0014;

      // Embers
      const pa = embers.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i=0;i<vels.length;i++){
        const v=vels[i];
        pa.setY(i, pa.getY(i)+v.vy);
        pa.setX(i, pa.getX(i)+v.vx+Math.sin(el+i*0.3)*0.0008);
        pa.setZ(i, pa.getZ(i)+v.vz);
        v.life += dt;
        if (v.life>v.maxLife || pa.getY(i)>3.8){
          const r=R(0.3,3.5),t=R(0,Math.PI*2);
          pa.setX(i, Math.cos(t)*r+R(-0.3,0.3));
          pa.setY(i, R(-2.0,-0.9));
          pa.setZ(i, Math.sin(t)*r+R(-0.3,0.3));
          v.life=0; v.maxLife=R(0.6,1.4); v.vy=R(0.007,0.022);
        }
      }
      pa.needsUpdate=true;

      // Orbit ring rotation
      orbit.rotation.y = el*0.38;
      (orbit.material as THREE.PointsMaterial).opacity = 0.35+0.22*Math.sin(el*1.2);

      // Sword reveal + sway
      if (revealed){
        swordParts.forEach((m) => {
          const mat = m.material as any;
          if (mat?.opacity < 0.62) mat.opacity = Math.min(0.62, mat.opacity+0.0025);
        });
        redLight.intensity = 0.85 + Math.sin(el*1.85)*0.42;
      }
      sword.rotation.z = 0.06 + Math.sin(el*0.58)*0.028;
      sword.position.y = Math.sin(el*0.48)*0.09;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      clearTimeout(revealTimeout);
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMM);
      window.removeEventListener("resize", onResize);
      embers.geometry.dispose();
      (embers.material as THREE.PointsMaterial).dispose();
      
      // Safely dispose renderer and canvas
      if (rendererRef.current) {
        rendererRef.current.dispose();
        if (container && container.contains(rendererRef.current.domElement)) {
          container.removeChild(rendererRef.current.domElement);
        }
        rendererRef.current = null;
      }
    };
  }, [revealed]);

  return (
    <div className="character-container">
      <div className="character-model" ref={divRef}>
        <div className="character-rim" />
      </div>
    </div>
  );
};

export default Scene;

