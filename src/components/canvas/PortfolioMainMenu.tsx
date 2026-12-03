import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  Gamepad2,
  Video,
  Cpu,
  GraduationCap,
  Workflow,
  Headphones,
  Sparkles,
} from 'lucide-react';
import { GameZoneId } from '../../types/game';
import { sound } from '../../constants/soundEffects';

interface PortfolioMainMenuProps {
  activeZone: GameZoneId;
  onSelectZone: (zone: GameZoneId, shouldEnter?: boolean) => void;
  onOpenAIDrawer: () => void;
  ecosystemXp: number;
  language: 'en' | 'vi';
  isModalOpen: boolean;
}

interface PrimaryMenuItem {
  id: GameZoneId;
  titleEn: string;
  titleVi: string;
  badgeEn: string;
  badgeVi: string;
  accent: string;
  icon: React.ReactNode;
}

interface SecondaryMenuItem {
  id: GameZoneId | 'ask-ai';
  labelEn: string;
  labelVi: string;
  accent: string;
  icon: React.ReactNode;
}

const PRIMARY_ITEMS: PrimaryMenuItem[] = [
  {
    id: 'arcade',
    titleEn: 'AI GAMES ARENA',
    titleVi: 'ĐẤU TRƯỜNG GAME AI',
    badgeEn: 'PLAYABLE · 01',
    badgeVi: 'CHƠI NGAY · 01',
    accent: '#E0483E',
    icon: <Gamepad2 className="h-4 w-4" />,
  },
  {
    id: 'vault',
    titleEn: 'YOUTUBE CINEMA & VIDEO VAULT',
    titleVi: 'RẠP YOUTUBE & KHO VIDEO',
    badgeEn: '72K + HYPERFRAMES · 02',
    badgeVi: '72K + HYPERFRAMES · 02',
    accent: '#F59E0B',
    icon: <Video className="h-4 w-4" />,
  },
  {
    id: 'projects',
    titleEn: 'AI PROJECTS & LAB',
    titleVi: 'PHÒNG THÍ NGHIỆM AI',
    badgeEn: 'LIVE TOOLS · 03',
    badgeVi: 'CÔNG CỤ AI · 03',
    accent: '#22D3EE',
    icon: <Cpu className="h-4 w-4" />,
  },
];

const SECONDARY_ITEMS: SecondaryMenuItem[] = [
  {
    id: 'academy',
    labelEn: 'Career & Certs',
    labelVi: 'Sự nghiệp',
    accent: '#10B981',
    icon: <GraduationCap className="h-3.5 w-3.5" />,
  },
  {
    id: 'shipyard',
    labelEn: 'AI Workflows',
    labelVi: 'Quy trình AI',
    accent: '#38BDF8',
    icon: <Workflow className="h-3.5 w-3.5" />,
  },
  {
    id: 'lounge',
    labelEn: 'Lo-Fi Lounge',
    labelVi: 'Lo-Fi',
    accent: '#A855F7',
    icon: <Headphones className="h-3.5 w-3.5" />,
  },
  {
    id: 'ask-ai',
    labelEn: 'Ask AI',
    labelVi: 'Hỏi AI',
    accent: '#F59E0B',
    icon: <Sparkles className="h-3.5 w-3.5" />,
  },
];

export const PortfolioMainMenu: React.FC<PortfolioMainMenuProps> = ({
  activeZone,
  onSelectZone,
  onOpenAIDrawer,
  ecosystemXp,
  language,
  isModalOpen,
}) => {
  const threeContainerRef = useRef<HTMLDivElement | null>(null);
  const spriteCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });

  const [focusRow, setFocusRow] = useState<'primary' | 'secondary'>('primary');
  const [primaryIdx, setPrimaryIdx] = useState<number>(0);
  const [secondaryIdx, setSecondaryIdx] = useState<number>(0);

  const currentHighlightedZone: GameZoneId =
    focusRow === 'primary'
      ? PRIMARY_ITEMS[primaryIdx].id
      : SECONDARY_ITEMS[secondaryIdx].id === 'ask-ai'
        ? activeZone
        : (SECONDARY_ITEMS[secondaryIdx].id as GameZoneId);

  const highlightedZoneRef = useRef<GameZoneId>(currentHighlightedZone);
  highlightedZoneRef.current = currentHighlightedZone;

  const xpRef = useRef<number>(ecosystemXp);
  xpRef.current = ecosystemXp;

  const triggerSelection = useCallback(
    (row: 'primary' | 'secondary', pIdx: number, sIdx: number) => {
      sound.playBip(780, 0.05);
      if (row === 'primary') {
        onSelectZone(PRIMARY_ITEMS[pIdx].id, true);
      } else {
        const item = SECONDARY_ITEMS[sIdx];
        if (item.id === 'ask-ai') {
          onOpenAIDrawer();
        } else {
          onSelectZone(item.id, true);
        }
      }
    },
    [onOpenAIDrawer, onSelectZone],
  );

  // Full Keyboard Navigation (WASD / Arrows / Enter)
  useEffect(() => {
    if (isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      const key = e.key.toLowerCase();

      if (key === 'w' || e.key === 'ArrowUp') {
        e.preventDefault();
        sound.playBip(620, 0.03);
        if (focusRow === 'secondary') {
          setFocusRow('primary');
          setPrimaryIdx(PRIMARY_ITEMS.length - 1);
          onSelectZone(PRIMARY_ITEMS[PRIMARY_ITEMS.length - 1].id, false);
        } else {
          const next = (primaryIdx - 1 + PRIMARY_ITEMS.length) % PRIMARY_ITEMS.length;
          setPrimaryIdx(next);
          onSelectZone(PRIMARY_ITEMS[next].id, false);
        }
      } else if (key === 's' || e.key === 'ArrowDown') {
        e.preventDefault();
        sound.playBip(620, 0.03);
        if (focusRow === 'primary') {
          if (primaryIdx < PRIMARY_ITEMS.length - 1) {
            const next = primaryIdx + 1;
            setPrimaryIdx(next);
            onSelectZone(PRIMARY_ITEMS[next].id, false);
          } else {
            setFocusRow('secondary');
            const secItem = SECONDARY_ITEMS[secondaryIdx];
            if (secItem.id !== 'ask-ai') onSelectZone(secItem.id, false);
          }
        } else {
          setFocusRow('primary');
          setPrimaryIdx(0);
          onSelectZone(PRIMARY_ITEMS[0].id, false);
        }
      } else if (key === 'a' || e.key === 'ArrowLeft') {
        e.preventDefault();
        sound.playBip(680, 0.03);
        setFocusRow('secondary');
        const next = (secondaryIdx - 1 + SECONDARY_ITEMS.length) % SECONDARY_ITEMS.length;
        setSecondaryIdx(next);
        const secItem = SECONDARY_ITEMS[next];
        if (secItem.id !== 'ask-ai') onSelectZone(secItem.id, false);
      } else if (key === 'd' || e.key === 'ArrowRight') {
        e.preventDefault();
        sound.playBip(680, 0.03);
        setFocusRow('secondary');
        const next = (secondaryIdx + 1) % SECONDARY_ITEMS.length;
        setSecondaryIdx(next);
        const secItem = SECONDARY_ITEMS[next];
        if (secItem.id !== 'ask-ai') onSelectZone(secItem.id, false);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerSelection(focusRow, primaryIdx, secondaryIdx);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusRow, primaryIdx, secondaryIdx, isModalOpen, onSelectZone, triggerSelection]);

  // LAYER 1: Three.js 3D Vietnam Cool Summer Sunset Scene & Props
  useEffect(() => {
    const container = threeContainerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x4a2742, 0.032);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 2.35, 11.5);
    camera.lookAt(0, 1.0, -4);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);
    } catch {
      return;
    }

    // Sunset Lighting (Warm Amber Sun + Cool Summer Teal Fill)
    const ambientLight = new THREE.AmbientLight(0x7c4d6b, 1.1);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffb347, 2.4);
    sunLight.position.set(6, 5.5, -14);
    scene.add(sunLight);

    const coolWaterFill = new THREE.DirectionalLight(0x2dd4bf, 0.85);
    coolWaterFill.position.set(-5, 2, 6);
    scene.add(coolWaterFill);

    // 1. Reflective Cool Summer Lake Plane
    const waterGeo = new THREE.PlaneGeometry(54, 34, 48, 32);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0e3b47,
      roughness: 0.22,
      metalness: 0.72,
      flatShading: true,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.set(0, 0, -4);
    scene.add(waterMesh);
    const baseWaterPos = waterGeo.attributes.position.array.slice() as Float32Array;

    // 2. Central Stone Courtyard Causeway
    const causewayGroup = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x2c3647, roughness: 0.85, metalness: 0.1 });
    for (let i = 0; i < 8; i++) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(2.8 + i * 0.14, 0.14, 1.3), stoneMat);
      slab.position.set(0, 0.04, -5.5 + i * 1.45);
      causewayGroup.add(slab);
    }
    scene.add(causewayGroup);

    // 3. Distant Limestone Karst Mountains (Ha Long / Ninh Binh)
    const karstGroup = new THREE.Group();
    const karstMat = new THREE.MeshStandardMaterial({ color: 0x2a1f36, roughness: 0.95, flatShading: true });
    const peaks = [
      { x: -13, z: -18, r: 3.4, h: 5.8 },
      { x: -7.5, z: -16, r: 2.6, h: 4.5 },
      { x: -3.5, z: -20, r: 3.8, h: 6.4 },
      { x: 4.2, z: -19, r: 3.2, h: 5.5 },
      { x: 9.5, z: -16, r: 2.9, h: 4.9 },
      { x: 14.5, z: -18, r: 3.7, h: 6.2 },
    ];
    peaks.forEach((p) => {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(p.r, p.h, 6), karstMat);
      cone.position.set(p.x, p.h * 0.42, p.z);
      karstGroup.add(cone);
    });
    scene.add(karstGroup);

    // 4. Central 3D Vietnamese Pavilion Gate (Khue Van Cac inspired)
    const pavilionGroup = new THREE.Group();
    pavilionGroup.position.set(0, 0, -7.2);
    const vermilionMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.55 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.65 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.65 });

    const basePlatform = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.35, 2.6), stoneMat);
    basePlatform.position.y = 0.17;
    pavilionGroup.add(basePlatform);

    [-1.9, -0.85, 0.85, 1.9].forEach((px) => {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.3, 8), vermilionMat);
      pillar.position.set(px, 1.45, 0);
      pavilionGroup.add(pillar);
    });

    const lowerRoof = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.25, 3.0), roofMat);
    lowerRoof.position.y = 2.65;
    pavilionGroup.add(lowerRoof);

    const upperTier = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.75, 2.0), vermilionMat);
    upperTier.position.y = 3.15;
    pavilionGroup.add(upperTier);

    const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(2.7, 1.05, 4), roofMat);
    upperRoof.rotation.y = Math.PI / 4;
    upperRoof.position.y = 3.95;
    pavilionGroup.add(upperRoof);

    const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
    finial.position.y = 4.55;
    pavilionGroup.add(finial);

    const innerLantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xfde68a }),
    );
    innerLantern.position.set(0, 1.75, 0);
    pavilionGroup.add(innerLantern);

    const pavilionLight = new THREE.PointLight(0xf59e0b, 3.2, 10);
    pavilionLight.position.set(0, 1.8, 0.6);
    pavilionGroup.add(pavilionLight);
    scene.add(pavilionGroup);

    // 5. Flanking 3D Props (Video Editing, Gaming, AI Core, Career/Skills)
    const propSpotlight = new THREE.PointLight(0xfde68a, 0, 7);
    scene.add(propSpotlight);

    // 5A. Video Editing Cinema Rig ('vault') - Left Outer
    const videoGroup = new THREE.Group();
    videoGroup.position.set(-4.9, 0.75, -2.8);
    const monitorBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 0.65), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 }));
    const monitorScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.76), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
    monitorScreen.position.z = 0.34;
    const reel1 = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 8, 16), goldMat);
    reel1.position.set(-0.36, 0.76, 0);
    const reel2 = reel1.clone();
    reel2.position.set(0.36, 0.76, 0);
    videoGroup.add(monitorBody, monitorScreen, reel1, reel2);
    scene.add(videoGroup);

    // 5B. Retro Pixel Arcade Cabinet ('arcade') - Left Inner
    const arcadeGroup = new THREE.Group();
    arcadeGroup.position.set(-2.65, 0.9, -1.6);
    const cabBody = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.85, 0.9), vermilionMat);
    const cabScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.62), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
    cabScreen.position.set(0, 0.35, 0.46);
    cabScreen.rotation.x = -0.18;
    const cabMarquee = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.24, 0.14), new THREE.MeshBasicMaterial({ color: 0xfde68a }));
    cabMarquee.position.set(0, 0.85, 0.44);
    arcadeGroup.add(cabBody, cabScreen, cabMarquee);
    scene.add(arcadeGroup);

    // 5C. Holographic AI Core ('projects' / 'shipyard') - Right Inner
    const aiGroup = new THREE.Group();
    aiGroup.position.set(2.65, 1.2, -1.6);
    const aiCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.48, 0),
      new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0891b2, emissiveIntensity: 0.9, wireframe: false }),
    );
    const aiRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.04, 8, 24), new THREE.MeshBasicMaterial({ color: 0x67e8f9 }));
    const aiRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.03, 8, 24), new THREE.MeshBasicMaterial({ color: 0xa855f7 }));
    aiGroup.add(aiCore, aiRing1, aiRing2);
    scene.add(aiGroup);

    // 5D. Career Trophy & Unlockable Skill Crystals ('academy' / 'lounge') - Right Outer
    const skillGroup = new THREE.Group();
    skillGroup.position.set(4.9, 0.75, -2.8);
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 0.7, 8), stoneMat);
    const trophyCup = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.16, 0.55, 8), goldMat);
    trophyCup.position.y = 0.65;
    const skillCrystals: THREE.Mesh[] = [];
    for (let c = 0; c < 3; c++) {
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.16, 0),
        new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.7 }),
      );
      crystal.position.set((c - 1) * 0.42, 1.25, 0);
      skillCrystals.push(crystal);
      skillGroup.add(crystal);
    }
    skillGroup.add(pedestal, trophyCup);
    scene.add(skillGroup);

    // 6. 3D Floating Hoi An Lanterns
    const lanterns3D: Array<{ mesh: THREE.Group; baseX: number; baseY: number; phase: number }> = [];
    const lanternSpecs = [
      { x: -6.2, y: 2.9, z: -3.2, color: 0xe0483e, phase: 0.3 },
      { x: 6.2, y: 3.1, z: -3.5, color: 0xf59e0b, phase: 1.7 },
      { x: -3.8, y: 2.3, z: 1.2, color: 0xf59e0b, phase: 2.8 },
      { x: 3.8, y: 2.4, z: 1.1, color: 0x22d3ee, phase: 4.1 },
    ];
    lanternSpecs.forEach((spec) => {
      const lg = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.48, 8),
        new THREE.MeshBasicMaterial({ color: spec.color }),
      );
      const light = new THREE.PointLight(spec.color, 1.4, 4.5);
      lg.add(body, light);
      lg.position.set(spec.x, spec.y, spec.z);
      scene.add(lg);
      lanterns3D.push({ mesh: lg, baseX: spec.x, baseY: spec.y, phase: spec.phase });
    });

    const handleResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const t = (now - startTime) / 1000;

      // Smooth mouse camera parallax
      const targetCamX = (mouseRef.current.x - 0.5) * 1.6;
      const targetCamY = 2.35 + (0.5 - mouseRef.current.y) * 0.55;
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.lookAt(0, 1.0, -4);

      // Gentle summer lake ripples
      const posAttr = waterGeo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = baseWaterPos[i * 3];
        const bz = baseWaterPos[i * 3 + 2];
        const wave = Math.sin(bx * 0.45 + t * 1.4) * 0.04 + Math.cos(bz * 0.55 + t * 1.1) * 0.035;
        posAttr.setY(i, wave);
      }
      posAttr.needsUpdate = true;

      // Animate 3D Props
      reel1.rotation.z = t * 1.8;
      reel2.rotation.z = t * 1.8;
      videoGroup.rotation.y = 0.25 + Math.sin(t * 0.7) * 0.08;

      arcadeGroup.rotation.y = 0.2 + Math.sin(t * 0.6) * 0.06;
      arcadeGroup.position.y = 0.9 + Math.sin(t * 1.5) * 0.05;

      aiCore.rotation.y = t * 1.2;
      aiCore.rotation.x = t * 0.5;
      aiRing1.rotation.x = t * 1.1;
      aiRing1.rotation.y = t * 0.7;
      aiRing2.rotation.y = -t * 0.9;
      aiRing2.rotation.z = t * 0.6;
      aiGroup.position.y = 1.25 + Math.sin(t * 1.8) * 0.09;

      const unlockedTier = xpRef.current >= 200 ? 3 : xpRef.current >= 50 ? 2 : 1;
      skillCrystals.forEach((cr, idx) => {
        cr.rotation.y = t * 1.4 + idx;
        cr.position.y = 1.25 + Math.sin(t * 2 + idx) * 0.06;
        const mat = cr.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = idx < unlockedTier ? 1.1 : 0.1;
        mat.color.setHex(idx < unlockedTier ? 0x10b981 : 0x334155);
      });
      skillGroup.rotation.y = -0.25 + Math.sin(t * 0.65) * 0.08;

      // Sway 3D Lanterns
      lanterns3D.forEach((l) => {
        l.mesh.position.y = l.baseY + Math.sin(t * 1.4 + l.phase) * 0.14;
        l.mesh.position.x = l.baseX + Math.cos(t * 0.9 + l.phase) * 0.08;
      });

      // Highlight active menu prop with warm spotlight
      const hz = highlightedZoneRef.current;
      if (hz === 'vault') {
        propSpotlight.position.set(videoGroup.position.x, 2.2, videoGroup.position.z + 1.0);
        propSpotlight.color.setHex(0xf43f5e);
        propSpotlight.intensity = 4.5;
      } else if (hz === 'arcade') {
        propSpotlight.position.set(arcadeGroup.position.x, 2.2, arcadeGroup.position.z + 1.0);
        propSpotlight.color.setHex(0xf59e0b);
        propSpotlight.intensity = 4.5;
      } else if (hz === 'projects' || hz === 'shipyard') {
        propSpotlight.position.set(aiGroup.position.x, 2.2, aiGroup.position.z + 1.0);
        propSpotlight.color.setHex(0x22d3ee);
        propSpotlight.intensity = 4.5;
      } else {
        propSpotlight.position.set(skillGroup.position.x, 2.2, skillGroup.position.z + 1.0);
        propSpotlight.color.setHex(0x10b981);
        propSpotlight.intensity = 4.5;
      }

      renderer?.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  // LAYER 2: Crisp 2D Foreground Sprites (Hoa Phuong Do, Lotus Pads, Fireflies & Breeze Petals)
  useEffect(() => {
    const canvas = spriteCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const startTime = performance.now();

    const petals = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 137) % 1000) / 1000,
      y: ((i * 73) % 1000) / 1000,
      speedX: 0.018 + (i % 4) * 0.006,
      speedY: 0.025 + (i % 5) * 0.007,
      phase: i * 0.7,
      size: 3 + (i % 3),
      isFirefly: i % 3 === 0,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(parent.clientWidth * dpr);
      canvas.height = Math.floor(parent.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const drawPixel = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    // 2D Pixel Vietnamese Summer Flamboyant Foliage Canopy (Hoa Phuong Do)
    const drawFlamboyantCorner = (isLeft: boolean, w: number, scale: number, t: number) => {
      const sway = Math.sin(t * 1.1 + (isLeft ? 0 : 1.5)) * 4;
      const baseX = isLeft ? 0 : w;
      const dir = isLeft ? 1 : -1;

      // Branch silhouette
      drawPixel(baseX + dir * (isLeft ? 0 : 140 * scale), 30 * scale, 140 * scale, 12 * scale, '#2B161B');
      // Crimson-coral summer blossom clusters
      const clusters = [
        { ox: 36, oy: 24, r: 34, c: '#DC2626' },
        { ox: 88, oy: 42, r: 28, c: '#EA580C' },
        { ox: 132, oy: 18, r: 24, c: '#F59E0B' },
        { ox: 56, oy: 64, r: 22, c: '#B91C1C' },
      ];
      clusters.forEach((cl) => {
        const cx = baseX + dir * cl.ox * scale + sway;
        const cy = cl.oy * scale;
        ctx.fillStyle = cl.c;
        ctx.beginPath();
        ctx.arc(cx, cy, cl.r * scale, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const render = (now: number) => {
      const t = (now - startTime) / 1000;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      const scale = Math.max(0.75, Math.min(1.25, w / 1280));
      const px = (mouseRef.current.x - 0.5) * 18;

      // 2D Framing Summer Flamboyant Branches (Hoa Phuong Do)
      drawFlamboyantCorner(true, w, scale, t);
      drawFlamboyantCorner(false, w, scale, t);

      // 2D Foreground Lotus Pads & Pink Hoa Sen Blossoms
      const lotuses = [
        { x: w * 0.22 - px * 1.1, y: h * 0.69 },
        { x: w * 0.78 - px * 1.1, y: h * 0.7 },
      ];
      lotuses.forEach((lt, idx) => {
        const bob = Math.sin(t * 1.4 + idx) * 2.5;
        drawPixel(lt.x - 18 * scale, lt.y + bob, 36 * scale, 7 * scale, '#065F46');
        drawPixel(lt.x - 8 * scale, lt.y - 6 * scale + bob, 16 * scale, 7 * scale, '#F472B6');
        drawPixel(lt.x - 4 * scale, lt.y - 10 * scale + bob, 8 * scale, 5 * scale, '#FBCFE8');
      });

      // Drifting Summer Petals & Warm Sunset Fireflies
      petals.forEach((p) => {
        if (p.isFirefly) {
          const fy = ((p.y - t * p.speedY * 0.45) % 1 + 1) % 1;
          const fx = (p.x + Math.sin(t * 0.9 + p.phase) * 0.02 + 1) % 1;
          ctx.fillStyle = '#FDE68A';
          ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t * 3 + p.phase);
          ctx.fillRect(fx * w, fy * h, p.size, p.size);
        } else {
          const py = ((p.y + t * p.speedY * 0.35) % 1 + 1) % 1;
          const pxPos = ((p.x + t * p.speedX * 0.35 + Math.sin(t + p.phase) * 0.02) % 1 + 1) % 1;
          ctx.fillStyle = '#FB7185';
          ctx.globalAlpha = 0.72;
          ctx.fillRect(pxPos * w, py * h, p.size + 1, p.size - 1);
        }
      });
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="relative h-full w-full select-none overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #16112B 0%, #3E2246 28%, #8F3E52 52%, #E07A48 64%, #103A48 66%, #091826 100%)',
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current = {
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
        };
      }}
    >
      {/* Sunset Glow Orb on the Horizon */}
      <div
        className="pointer-events-none absolute left-1/2 top-[44%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-2xl"
        style={{
          background: 'radial-gradient(circle, rgba(254,240,138,0.85) 0%, rgba(245,158,11,0.45) 45%, rgba(224,72,62,0) 75%)',
        }}
      />

      {/* Layer 1: Three.js 3D Scene (Lake, Karsts, Pavilion, 3D Gaming/Video/AI Props) */}
      <div ref={threeContainerRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Layer 2: Crisp 2D Foreground Sprites (Hoa Phuong Do, Lotus Pads, Petals & Fireflies) */}
      <canvas ref={spriteCanvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Subtle Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(9,13,22,0.55)_100%)]" />

      {/* Top-Center Hero Title Block */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center pt-5 sm:pt-7 text-center px-4">
        <h1
          className="font-serif text-3xl sm:text-5xl font-black tracking-[0.08em] text-[#FEF3C7] uppercase"
          style={{
            textShadow: '0 3px 0 #16112B, 0 6px 24px rgba(0,0,0,0.85)',
          }}
        >
          <span className="text-[#FFFBEB]">HOANG </span>
          <span className="text-[#F59E0B]">CAO MINH</span>
        </h1>
        <p
          className="mt-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#FDE68A]"
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}
        >
          {language === 'en'
            ? 'AI Game Director · Multimedia Strategist · Creative Technologist'
            : 'Đạo diễn Game AI · Chiến lược gia Đa phương tiện · Kỹ sư Sáng tạo'}
        </p>
        <p
          className="mt-1 font-mono text-[11px] font-medium text-[#E2E8F0]/90"
          style={{ textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}
        >
          @2026 Developed by MrLuke1618.
        </p>
      </div>

      {/* Bottom-Center Foxfire '95 Dynamic Command Menu Box */}
      <div className="absolute inset-x-0 bottom-16 sm:bottom-10 z-20 flex justify-center px-4">
        <div className="w-full max-w-[540px] rounded-xl border-2 border-[#F59E0B]/70 bg-[#0B101B]/88 p-3 shadow-[0_18px_48px_rgba(0,0,0,0.85),4px_4px_0_rgba(2,6,23,0.95)] backdrop-blur-md">
          {/* Primary Menu Rows */}
          <div className="space-y-1.5">
            {PRIMARY_ITEMS.map((item, idx) => {
              const isSelected = focusRow === 'primary' && primaryIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => {
                    setFocusRow('primary');
                    setPrimaryIdx(idx);
                    onSelectZone(item.id, false);
                  }}
                  onClick={() => triggerSelection('primary', idx, secondaryIdx)}
                  className="flex w-full items-center justify-between rounded-md border px-3.5 py-2.5 text-left transition-all duration-150"
                  style={
                    isSelected
                      ? {
                          backgroundColor: item.accent,
                          borderColor: '#FEF3C7',
                          color: '#FFFFFF',
                          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.25)',
                        }
                      : {
                          backgroundColor: '#111827',
                          borderColor: '#1E293B',
                          color: '#F8FAFC',
                        }
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 font-mono text-xs font-black">
                      {isSelected ? '▸' : '·'}
                    </span>
                    <span className={isSelected ? 'text-white' : 'text-[#F59E0B]'}>
                      {item.icon}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold tracking-wider">
                      {language === 'en' ? item.titleEn : item.titleVi}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[10px] font-bold tracking-wider ${
                      isSelected ? 'text-[#FEF3C7]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {language === 'en' ? item.badgeEn : item.badgeVi}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Secondary 4-Button Sub-Row */}
          <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {SECONDARY_ITEMS.map((item, idx) => {
              const isSelected = focusRow === 'secondary' && secondaryIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => {
                    setFocusRow('secondary');
                    setSecondaryIdx(idx);
                    if (item.id !== 'ask-ai') onSelectZone(item.id, false);
                  }}
                  onClick={() => triggerSelection('secondary', primaryIdx, idx)}
                  className="flex items-center justify-center gap-1.5 rounded-md border px-2 py-2 text-[11px] font-bold transition-all"
                  style={
                    isSelected
                      ? {
                          borderColor: item.accent,
                          backgroundColor: `${item.accent}28`,
                          color: '#FFFFFF',
                          boxShadow: `inset 0 -2px 0 ${item.accent}`,
                        }
                      : {
                          borderColor: '#1E293B',
                          backgroundColor: '#0F172A',
                          color: '#CBD5E1',
                        }
                  }
                >
                  <span style={{ color: item.accent }}>{item.icon}</span>
                  <span>{language === 'en' ? item.labelEn : item.labelVi}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Foxfire '95 Keyboard & Skill Status Strip */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-[#1E293B] pt-2 font-mono text-[10px] text-[#94A3B8]">
            <span className="font-bold text-[#F59E0B]">
              {language === 'en' ? 'SKILL XP:' : 'ĐIỂM KỸ NĂNG:'} {ecosystemXp}
            </span>
            <span>•</span>
            <span>{language === 'en' ? '[W/S] Move' : '[W/S] Di chuyển'}</span>
            <span>•</span>
            <span>{language === 'en' ? '[A/D] Switch' : '[A/D] Chuyển mục'}</span>
            <span>•</span>
            <span>{language === 'en' ? '[ENTER] Select' : '[ENTER] Chọn'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
