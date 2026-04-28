import { useRef, useEffect, useState } from 'react';
import bossImgSrc from "@assets/e152410c-5498-456a-8d43-26cea3d63d0d-removebg-preview_1776123970539.png";
import bgVideoSrc from "@assets/0424_1777131774589.mp4";
import playerImgSrc from "@assets/Captura_de_tela_2026-01-22_123415_1769096914916.png";
import bossMusicSrc from "@assets/videoplayback_(4)_1776199301326.mp3";
import pawImgSrc from "@assets/ChatGPT_Image_19_de_abr._de_2026__12_34_25-removebg-preview_1776613579686.png";
import explosionImgSrc from "@assets/R-removebg-preview_(1)_1776713800465.png";
import explosionSoundSrc from "@assets/bite2b_1776713823046.wav";
import parabensSrc from "@assets/8f27e6ed4204aedd72b3829f74c1fd8c_1776714966439.png";
import cheerSrc from "@assets/cheer_1776714971993.wav";
import gameOverImgSrc from "@assets/4cf09a9185f2fb1270fb92814f1955e0_1776715574478.png";
import deathSoundSrc from "@assets/death_1776715580523.wav";
import hitSoundSrc from "@assets/attack8_1776809156813.wav";
import bombSoundSrc from "@assets/die1_1777251258056.wav";
import rapidSoundSrc from "@assets/powerup55_1777332100192.wav";
import phaseSoundSrc from "@assets/alarm2_1776809188762.wav";
import jacareImgSrc from "@assets/jacare-para-colorir-removebg-preview_1769096945568.png";
import shieldImgSrc from "@assets/e19c774e-0b9c-4cdc-8fa4-62594e511ba3-removebg-preview_1776825798313.png";
import rapidImgSrc from "@assets/content-removebg-preview_(20)_1777242437255.png";
import bombImgSrc from "@assets/content-removebg-preview_(21)_1777243286412.png";
import lifeImgSrc from "@assets/content-removebg-preview_(16)_1776815666235.png";
import bossVoice0 from "@assets/Gravação_de_Tela_2026-04-19_131041_(mp3cut.net)_1776712547364.mp3";
import bossVoice1 from "@assets/Gravação_de_Tela_2026-04-19_131041_(mp3cut.net)_(1)_1776712547364.mp3";
import bossVoice2 from "@assets/Gravação_de_Tela_2026-04-19_131041_(mp3cut.net)_(2)_1776712547363.mp3";
import bossVoice3 from "@assets/Gravação_de_Tela_2026-04-19_131041_(mp3cut.net)_(3)_1776712547363.mp3";
import bossVoice4 from "@assets/Gravação_de_Tela_2026-04-19_131041_(mp3cut.net)_(4)_1776712547363.mp3";
import bossVoice5 from "@assets/Gravação_de_Tela_2026-04-19_131041_(mp3cut.net)_(5)_1776712547362.mp3";
import bossVoice6 from "@assets/Gravação_de_Tela_2026-04-19_131041_(mp3cut.net)_(6)_1776712547361.mp3";

const bossVoices = [bossVoice0, bossVoice1, bossVoice2, bossVoice3, bossVoice4, bossVoice5, bossVoice6];

const GW = 1920;
const GH = 1080;

interface Bullet {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  color: string;
  homing: boolean;
  life: number;
  maxLife: number;
  isPaw?: boolean;
  rotation?: number;
}

interface PlayerBullet {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  damage: number;
  isRapid?: boolean;
}

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  color: string;
  life: number;
  maxLife: number;
}

type MinionType = 'normal' | 'fast' | 'tank' | 'shooter' | 'elite';
interface Minion {
  x: number; y: number;
  vx: number; vy: number;
  hp: number;
  maxHp: number;
  r: number;
  type: MinionType;
  attackTimer: number;
  zigzagPhase?: number;
  zigzagAmp?: number;
  baseY?: number;
  isFormation?: boolean;
}

interface MinionFormation {
  pattern: 'line' | 'file' | 'v' | 'wall' | 'zigzag';
  framesRemaining: number;
}

interface PowerUp {
  x: number; y: number;
  vy: number;
  type: 'SHIELD' | 'RAPID' | 'BOMB';
  r: number;
}

interface Explosion {
  x: number; y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
  rotation: number;
}

interface BossState {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  phase: 1 | 2 | 3;
  glitchTimer: number;
  attackTimer: number;
  bobTimer: number;
  spiralAngle: number;
  wonFrame: number;
  lostFrame: number;
  immuneUntil: number;
}

interface PlayerState {
  x: number; y: number;
  hp: number; maxHp: number;
  r: number;
  invincible: number;
  shieldExpiry: number;
  rapidExpiry: number;
}

interface Shockwave {
  x: number; y: number;
  life: number; maxLife: number;
  maxR: number;
  color: string;
}

interface GState {
  player: PlayerState;
  boss: BossState;
  bullets: Bullet[];
  playerBullets: PlayerBullet[];
  particles: Particle[];
  minions: Minion[];
  powerUps: PowerUp[];
  shockwaves: Shockwave[];
  keys: Set<string>;
  lastShot: number;
  frame: number;
  screenShake: number;
  flashAlpha: number;
  flashColor: string;
  phaseTransition: number;
  won: boolean;
  lost: boolean;
  score: number;
  explosions: Explosion[];
  explosionTimer: number;
  formation: MinionFormation | null;
  nextRandomMinionFrame: number;
  nextFormationFrame: number;
}

interface Props {
  onComplete: (won: boolean, score: number) => void;
  onBack: () => void;
  paused?: boolean;
}

function makeState(): GState {
  return {
    player: { x: 220, y: GH / 2, hp: 5, maxHp: 5, r: 26, invincible: 0, shieldExpiry: 0, rapidExpiry: 0 },
    boss: { x: GW - 270, y: GH / 2 - 40, hp: 20000, maxHp: 20000, phase: 1, glitchTimer: 0, attackTimer: 0, bobTimer: 0, spiralAngle: 0, wonFrame: 0, lostFrame: 0, immuneUntil: 0 },
    bullets: [],
    playerBullets: [],
    particles: [],
    minions: [],
    powerUps: [],
    shockwaves: [],
    keys: new Set<string>(),
    lastShot: 0,
    frame: 0,
    screenShake: 0,
    flashAlpha: 0,
    flashColor: '#ff0000',
    phaseTransition: 0,
    won: false,
    lost: false,
    score: 0,
    explosions: [],
    explosionTimer: 0,
    formation: null,
    nextRandomMinionFrame: 180,
    nextFormationFrame: 480,
  };
}

const MINION_STATS: Record<MinionType, { hp: number; speed: number; r: number; color: string }> = {
  normal:  { hp: 60,  speed: 130, r: 46, color: '#883300' },
  fast:    { hp: 30,  speed: 240, r: 38, color: '#0088aa' },
  tank:    { hp: 180, speed: 70,  r: 62, color: '#444444' },
  shooter: { hp: 70,  speed: 90,  r: 50, color: '#aa00aa' },
  elite:   { hp: 260, speed: 150, r: 70, color: '#ffaa00' },
};

function makeMinion(x: number, y: number, type: MinionType, dirOverride?: { vx: number; vy: number }, isFormation = false): Minion {
  const st = MINION_STATS[type];
  let vx = -st.speed, vy = 0;
  if (dirOverride) { vx = dirOverride.vx; vy = dirOverride.vy; }
  return { x, y, vx, vy, hp: st.hp, maxHp: st.hp, r: st.r, type, attackTimer: Math.floor(Math.random() * 60), isFormation };
}

function spawnRandomMinion(s: GState) {
  if (s.minions.length >= 16) return;
  const r = Math.random();
  let type: MinionType = 'normal';
  if (r < 0.10) type = 'elite';
  else if (r < 0.30) type = 'fast';
  else if (r < 0.50) type = 'tank';
  else if (r < 0.72) type = 'shooter';
  const edge = Math.floor(Math.random() * 3);
  let x = 0, y = 0, dir;
  const st = MINION_STATS[type];
  if (edge === 0) {
    x = GW + 60; y = 100 + Math.random() * (GH - 200);
    const dx = s.player.x - x, dy = s.player.y - y;
    const d = Math.hypot(dx, dy) || 1;
    dir = { vx: (dx / d) * st.speed, vy: (dy / d) * st.speed };
  } else if (edge === 1) {
    x = GW * 0.4 + Math.random() * GW * 0.55; y = -60;
    dir = { vx: -st.speed * 0.5, vy: st.speed * 0.7 };
  } else {
    x = GW * 0.4 + Math.random() * GW * 0.55; y = GH + 60;
    dir = { vx: -st.speed * 0.5, vy: -st.speed * 0.7 };
  }
  s.minions.push(makeMinion(x, y, type, dir));
}

function spawnFormation(s: GState) {
  const patterns: MinionFormation['pattern'][] = ['line', 'file', 'v', 'wall', 'zigzag'];
  const pattern = patterns[Math.floor(Math.random() * patterns.length)];
  s.formation = { pattern, framesRemaining: 600 };
  if (pattern === 'line') {
    const count = 6;
    const speed = 180;
    for (let i = 0; i < count; i++) {
      const y = (GH / (count + 1)) * (i + 1);
      s.minions.push(makeMinion(GW + 60 + i * 10, y, 'normal', { vx: -speed, vy: 0 }, true));
    }
  } else if (pattern === 'file') {
    const count = 5;
    const speed = 200;
    const y = 200 + Math.random() * (GH - 400);
    for (let i = 0; i < count; i++) {
      s.minions.push(makeMinion(GW + 80 + i * 110, y, 'fast', { vx: -speed, vy: 0 }, true));
    }
  } else if (pattern === 'v') {
    const count = 7;
    const speed = 170;
    const cy = GH / 2;
    const tip = makeMinion(GW + 40, cy, 'elite', { vx: -speed, vy: 0 }, true);
    s.minions.push(tip);
    for (let i = 1; i <= (count - 1) / 2; i++) {
      const off = i * 80;
      s.minions.push(makeMinion(GW + 40 + i * 80, cy - off, 'normal', { vx: -speed, vy: -speed * 0.15 }, true));
      s.minions.push(makeMinion(GW + 40 + i * 80, cy + off, 'normal', { vx: -speed, vy: speed * 0.15 }, true));
    }
  } else if (pattern === 'wall') {
    const cols = 2, rows = 5;
    const speed = 140;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const y = (GH / (rows + 1)) * (r + 1);
        s.minions.push(makeMinion(GW + 60 + c * 90, y, 'tank', { vx: -speed, vy: 0 }, true));
      }
    }
  } else {
    const count = 5;
    const speed = 200;
    for (let i = 0; i < count; i++) {
      const y = 200 + Math.random() * (GH - 400);
      const m = makeMinion(GW + 60 + i * 140, y, 'fast', { vx: -speed, vy: 0 }, true);
      m.zigzagPhase = Math.random() * Math.PI * 2;
      m.zigzagAmp = 220;
      m.baseY = y;
      s.minions.push(m);
    }
  }
}

function spawnMinionBullet(s: GState, m: Minion) {
  const dx = s.player.x - m.x, dy = s.player.y - m.y;
  const d = Math.hypot(dx, dy) || 1;
  const speed = 320;
  s.bullets.push({ x: m.x, y: m.y, vx: (dx / d) * speed, vy: (dy / d) * speed, r: 9, color: '#ff66ff', homing: false, life: 240, maxLife: 240 });
}

function spawnFan(s: GState, count: number, spread: number, speed: number, extras = 0) {
  const COLS = ['#ff4444', '#ff8800', '#ffff00', '#ff44ff', '#44ffff', '#ff0066'];
  for (let i = 0; i < count; i++) {
    const angle = Math.PI + (-spread / 2 + (spread / Math.max(count - 1, 1)) * i) + extras;
    s.bullets.push({ x: s.boss.x - 90, y: s.boss.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, r: 11, color: COLS[i % COLS.length], homing: false, life: 320, maxLife: 320 });
  }
}

function spawnSpiral(s: GState, speed: number) {
  const arms = s.boss.phase === 3 ? 5 : 3;
  for (let arm = 0; arm < arms; arm++) {
    const a = s.boss.spiralAngle + (arm * (Math.PI * 2 / arms));
    const col = `hsl(${(a * 180 / Math.PI) % 360},100%,60%)`;
    s.bullets.push({ x: s.boss.x - 90, y: s.boss.y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, r: 10, color: col, homing: false, life: 260, maxLife: 260 });
  }
}

function spawnAimed(s: GState, speed: number, homing = false) {
  const dx = s.player.x - s.boss.x;
  const dy = s.player.y - s.boss.y;
  const dist = Math.hypot(dx, dy) || 1;
  s.bullets.push({ x: s.boss.x - 90, y: s.boss.y, vx: (dx / dist) * speed, vy: (dy / dist) * speed, r: homing ? 13 : 11, color: homing ? '#ff00ff' : '#ffaa00', homing, life: 420, maxLife: 420 });
}

function spawnSideAttack(s: GState, fromLeft: boolean) {
  const startX = fromLeft ? -30 : GW + 30;
  const vx = fromLeft ? 440 : -440;
  const rows = s.boss.phase === 3 ? 10 : 7;
  for (let i = 0; i < rows; i++) {
    const y = (GH / (rows + 1)) * (i + 1);
    s.bullets.push({ x: startX, y, vx, vy: 0, r: 12, color: '#00ffff', homing: false, life: 360, maxLife: 360 });
  }
}

function spawnRain(s: GState) {
  const x = Math.random() * GW * 0.85;
  const speed = 320 + Math.random() * 160;
  s.bullets.push({ x, y: -40, vx: 0, vy: speed, r: 34, color: '#aaaaff', homing: false, life: 340, maxLife: 340, isPaw: true, rotation: Math.random() * Math.PI * 2 });
}

function spawnRainUp(s: GState) {
  const x = Math.random() * GW * 0.85;
  const speed = 320 + Math.random() * 160;
  s.bullets.push({ x, y: GH + 40, vx: 0, vy: -speed, r: 34, color: '#ffaaaa', homing: false, life: 340, maxLife: 340, isPaw: true, rotation: Math.random() * Math.PI * 2 });
}

function spawnCross(s: GState) {
  const speed = 380;
  const rows = [150, 350, 540, 730, 930];
  for (const yPos of rows) {
    s.bullets.push({ x: GW + 30, y: yPos, vx: -speed, vy: 0, r: 13, color: '#ff0000', homing: false, life: 420, maxLife: 420 });
  }
}

function spawnWave(s: GState) {
  const count = 14;
  for (let i = 0; i < count; i++) {
    const y = (GH / (count - 1)) * i;
    const waveOff = Math.sin(i * 0.7) * 0.4;
    const angle = Math.PI + waveOff;
    const speed = 320;
    s.bullets.push({ x: s.boss.x - 90, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, r: 10, color: '#ff8800', homing: false, life: 300, maxLife: 300 });
  }
}

function updateWonExplosions(s: GState, playExplosionSound: () => void) {
  s.frame++;
  for (const ex of s.explosions) { ex.life--; }
  s.explosions = s.explosions.filter(ex => ex.life > 0);

  const elapsed = s.frame - s.boss.wonFrame;
  if (elapsed < 360) {
    s.explosionTimer++;
    const interval = 22 + Math.floor(Math.random() * 18);
    if (s.explosionTimer >= interval) {
      s.explosionTimer = 0;
      const ex: Explosion = {
        x: s.boss.x + (Math.random() - 0.5) * 420,
        y: s.boss.y + (Math.random() - 0.5) * 480,
        r: 0,
        maxR: 130 + Math.random() * 150,
        life: 70,
        maxLife: 70,
        rotation: Math.random() * Math.PI * 2,
      };
      s.explosions.push(ex);
      for (let i = 0; i < 10; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 100 + Math.random() * 280;
        const hue = Math.random() < 0.5 ? `hsl(${20 + Math.random() * 30},100%,60%)` : `hsl(${40 + Math.random() * 20},100%,70%)`;
        s.particles.push({ x: ex.x, y: ex.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 4 + Math.random() * 10, color: hue, life: 60 + Math.random() * 50, maxLife: 110 });
      }
      s.screenShake = Math.max(s.screenShake, 10);
      playExplosionSound();
    }
    for (const ex of s.explosions) { ex.r = ex.maxR * (1 - ex.life / ex.maxLife); }
  }

  for (const p of s.particles) {
    p.x += p.vx / 60; p.y += p.vy / 60;
    p.vx *= 0.94; p.vy *= 0.94;
    p.life--;
  }
  s.particles = s.particles.filter(p => p.life > 0);
  if (s.screenShake > 0) s.screenShake--;
}

function update(s: GState, dt: number, onDeath?: () => void, onHit?: () => void, onPhase?: () => void, onBomb?: () => void, onRapid?: () => void, onShield?: () => void) {
  s.frame++;
  s.boss.bobTimer += dt;
  s.boss.attackTimer++;
  s.boss.spiralAngle += dt * (s.boss.phase === 3 ? 4.5 : s.boss.phase === 2 ? 3.0 : 2.0);

  const bobOff = Math.sin(s.boss.bobTimer * 1.6) * 22;
  s.boss.x = GW - 270;
  s.boss.y = GH / 2 - 40 + bobOff;

  const PLAYER_SPEED = 600;
  let dx = 0, dy = 0;
  if (s.keys.has('KeyW') || s.keys.has('ArrowUp')) dy -= 1;
  if (s.keys.has('KeyS') || s.keys.has('ArrowDown')) dy += 1;
  if (s.keys.has('KeyA') || s.keys.has('ArrowLeft')) dx -= 1;
  if (s.keys.has('KeyD') || s.keys.has('ArrowRight')) dx += 1;
  if (dx !== 0 && dy !== 0) { dx *= 0.707; dy *= 0.707; }
  s.player.x = Math.max(s.player.r, Math.min(GW * 0.52, s.player.x + dx * PLAYER_SPEED * dt));
  s.player.y = Math.max(s.player.r, Math.min(GH - s.player.r, s.player.y + dy * PLAYER_SPEED * dt));

  const isRapid = s.frame < s.player.rapidExpiry;
  const shotCooldown = isRapid ? 3 : 8;
  if ((s.keys.has('KeyE') || s.keys.has('Space')) && s.frame - s.lastShot > shotCooldown) {
    s.lastShot = s.frame;
    s.playerBullets.push({ x: s.player.x + s.player.r, y: s.player.y, vx: 1500, vy: 0, r: 9, damage: isRapid ? 18.36 : 30, isRapid });
    if (isRapid) {
      s.playerBullets.push({ x: s.player.x + s.player.r, y: s.player.y - 14, vx: 1480, vy: 0, r: 7, damage: 12.24, isRapid: true });
    }
  }

  for (const pb of s.playerBullets) { pb.x += pb.vx * dt; pb.y += pb.vy * dt; }

  const BOSS_R = 240;
  const bossImmune = s.frame < s.boss.immuneUntil;
  s.playerBullets = s.playerBullets.filter(pb => {
    if (pb.x > GW + 50) return false;
    if (s.boss.hp > 0 && Math.hypot(pb.x - s.boss.x, pb.y - s.boss.y) < BOSS_R) {
      if (!bossImmune) {
        s.boss.hp = Math.max(0, s.boss.hp - pb.damage);
        s.score += 10;
        for (let i = 0; i < 4; i++) {
          const a = Math.random() * Math.PI * 2;
          const spd = 100 + Math.random() * 200;
          s.particles.push({ x: pb.x, y: pb.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 3 + Math.random() * 5, color: `hsl(${30 + Math.random() * 30},100%,60%)`, life: 20, maxLife: 20 });
        }
      } else {
        s.particles.push({ x: pb.x, y: pb.y, vx: 0, vy: -80, r: 8, color: '#aaaaaa', life: 15, maxLife: 15 });
      }
      return false;
    }
    return true;
  });

  s.minions = s.minions.filter(m => {
    let alive = true;
    s.playerBullets = s.playerBullets.filter(pb => {
      if (Math.hypot(pb.x - m.x, pb.y - m.y) < m.r + pb.r) {
        m.hp -= pb.damage;
        if (m.hp <= 0) {
          alive = false; s.score += 50;
          for (let i = 0; i < 10; i++) {
            const a = Math.random() * Math.PI * 2;
            s.particles.push({ x: m.x, y: m.y, vx: Math.cos(a) * 220, vy: Math.sin(a) * 220, r: 4, color: '#ff6600', life: 25, maxLife: 25 });
          }
        }
        return false;
      }
      return true;
    });
    return alive;
  });

  const bossPct = s.boss.hp / s.boss.maxHp;
  const newPhase: 1 | 2 | 3 = bossPct > 0.667 ? 1 : bossPct > 0.333 ? 2 : 3;
  if (newPhase > s.boss.phase && !s.won) {
    s.boss.phase = newPhase;
    onPhase?.();
    s.boss.immuneUntil = s.frame + 240;
    s.phaseTransition = 100;
    s.screenShake = 40;
    s.flashAlpha = 0.9;
    s.flashColor = newPhase === 3 ? '#ff0000' : '#ff6600';
    s.bullets = [];
    s.boss.attackTimer = 0;
  }

  if (s.boss.hp <= 0 && !s.won && !s.lost) {
    s.won = true;
    s.boss.wonFrame = s.frame;
    s.screenShake = 60;
    s.score += 5000;
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 200 + Math.random() * 500;
      s.particles.push({ x: s.boss.x, y: s.boss.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 6 + Math.random() * 16, color: `hsl(${Math.random() * 360},100%,60%)`, life: 120, maxLife: 120 });
    }
  }

  const phase = s.boss.phase;
  const t = s.boss.attackTimer;

  if (!s.won && s.boss.hp > 0) {
    if (phase === 1) {
      if (t % 160 === 0) spawnFan(s, 6, Math.PI * 1.1, 250);
      if (t % 120 === 0) spawnAimed(s, 200);
      if (t % 28 === 0 && t > 60) spawnSpiral(s, 220);
      if (t % 350 === 0) spawnWave(s);
    } else if (phase === 2) {
      if (t % 36 === 0) spawnSpiral(s, 275);
      if (t % 200 === 0) spawnFan(s, 7, Math.PI * 1.2, 255);
      if (t % 160 === 0) spawnAimed(s, 220);
      if (t % 300 === 0) spawnWave(s);
      if (t % 500 === 0) spawnSideAttack(s, false);
      if (t % 480 === 0) spawnRain(s);
      if (t % 380 === 0) spawnRainUp(s);
    } else {
      if (t % 32 === 0) spawnSpiral(s, 310);
      if (t % 320 === 0) spawnFan(s, 7, Math.PI * 1.3, 280);
      if (t % 230 === 0) spawnAimed(s, 200, true);
      if (t % 80 === 0) spawnRain(s);
      if (t % 65 === 0) spawnRainUp(s);
      if (t % 520 === 0) spawnSideAttack(s, false);
      if (t % 440 === 0) spawnWave(s);
    }
  }

  s.boss.glitchTimer = Math.max(0, s.boss.glitchTimer - 1);
  if (Math.random() < (phase === 3 ? 0.03 : 0.01)) s.boss.glitchTimer = 10 + Math.random() * 20;

  if (!s.won && s.boss.hp > 0) {
    if (s.frame >= s.nextRandomMinionFrame) {
      const baseMin = phase === 3 ? 35  : phase === 2 ? 70 : 115;
      const baseRng = phase === 3 ? 65  : phase === 2 ? 115 : 190;
      const interval = baseMin + Math.floor(Math.random() * baseRng);
      s.nextRandomMinionFrame = s.frame + interval;
      const formationActive = !!s.formation;
      const chance = formationActive ? 0.35 : 0.85;
      if (Math.random() < chance) spawnRandomMinion(s);
    }
    if (s.frame >= s.nextFormationFrame) {
      const fMin = phase === 3 ? 90 : phase === 2 ? 150 : 230;
      const fRng = phase === 3 ? 100 : phase === 2 ? 170 : 230;
      const interval = fMin + Math.floor(Math.random() * fRng);
      s.nextFormationFrame = s.frame + interval;
      if (!s.formation && Math.random() < 0.7) {
        spawnFormation(s);
        if (Math.random() < 0.15) {
          s.nextFormationFrame = s.frame + 180;
        }
      }
    }
    if (s.formation) {
      s.formation.framesRemaining--;
      const stillHere = s.minions.some(m => m.isFormation && m.x > -100);
      if (s.formation.framesRemaining <= 0 || !stillHere) s.formation = null;
    }
  }

  for (const m of s.minions) {
    m.x += m.vx * dt; m.y += m.vy * dt;
    if (m.zigzagAmp !== undefined && m.baseY !== undefined) {
      m.zigzagPhase = (m.zigzagPhase ?? 0) + dt * 3;
      m.y = m.baseY + Math.sin(m.zigzagPhase) * m.zigzagAmp;
    } else if (m.y < m.r || m.y > GH - m.r) {
      m.vy *= -1;
    }
    if (m.type === 'shooter') {
      m.attackTimer++;
      if (m.attackTimer > 110 && m.x < GW - 20 && m.x > 100) {
        m.attackTimer = 0;
        spawnMinionBullet(s, m);
      }
    }
  }
  s.minions = s.minions.filter(m => m.x > -120 && m.y > -180 && m.y < GH + 180);

  for (const b of s.bullets) {
    b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.isPaw) b.rotation = (b.rotation ?? 0) + dt * (b.vy > 0 ? 3.5 : -3.5);
    if (b.homing && b.life > b.maxLife * 0.5) {
      const ddx = s.player.x - b.x, ddy = s.player.y - b.y;
      const dist = Math.hypot(ddx, ddy) || 1;
      const ts = 160 * dt;
      b.vx += (ddx / dist) * ts; b.vy += (ddy / dist) * ts;
      const spd = Math.hypot(b.vx, b.vy);
      if (spd > 310) { b.vx = (b.vx / spd) * 310; b.vy = (b.vy / spd) * 310; }
    }
    b.life--;
  }
  s.bullets = s.bullets.filter(b => b.x > -80 && b.x < GW + 80 && b.y > -80 && b.y < GH + 80);

  const isShield = s.frame < s.player.shieldExpiry;
  if (s.player.invincible <= 0 && !isShield && !s.won) {
    for (let i = s.bullets.length - 1; i >= 0; i--) {
      const b = s.bullets[i];
      if (Math.hypot(b.x - s.player.x, b.y - s.player.y) < b.r + s.player.r * 0.55) {
        s.player.hp--;
        onHit?.();
        s.player.invincible = 120;
        s.screenShake = 22;
        s.flashAlpha = 0.55;
        s.flashColor = '#ff0000';
        s.bullets.splice(i, 1);
        for (let j = 0; j < 15; j++) {
          const a = Math.random() * Math.PI * 2;
          s.particles.push({ x: s.player.x, y: s.player.y, vx: Math.cos(a) * (120 + Math.random() * 200), vy: Math.sin(a) * (120 + Math.random() * 200), r: 3 + Math.random() * 5, color: '#ff4444', life: 30, maxLife: 30 });
        }
        if (s.player.hp <= 0 && !s.lost) { s.lost = true; s.boss.lostFrame = s.frame; onDeath?.(); }
        break;
      }
    }
    for (const m of s.minions) {
      if (Math.hypot(m.x - s.player.x, m.y - s.player.y) < m.r + s.player.r * 0.6) {
        s.player.hp--;
        onHit?.();
        s.player.invincible = 120;
        s.screenShake = 15;
        if (s.player.hp <= 0 && !s.lost) { s.lost = true; s.boss.lostFrame = s.frame; onDeath?.(); }
        break;
      }
    }
  }

  s.player.invincible = Math.max(0, s.player.invincible - 1);

  for (const p of s.powerUps) {
    p.y += p.vy * dt;
    if (Math.hypot(p.x - s.player.x, p.y - s.player.y) < p.r + s.player.r) {
      if (p.type === 'SHIELD') { s.player.shieldExpiry = s.frame + 300; onShield?.(); }
      else if (p.type === 'RAPID') { s.player.rapidExpiry = s.frame + 360; onRapid?.(); }
      else {
        s.bullets = [];
        s.screenShake = 18;
        s.score += 200;
        onBomb?.();
        s.minions.forEach(m => { m.hp -= 200; });
        s.minions = s.minions.filter(m => m.hp > 0);
        s.shockwaves.push({ x: p.x, y: p.y, life: 220, maxLife: 220, maxR: Math.hypot(GW, GH), color: '#ff2222' });
        s.shockwaves.push({ x: p.x, y: p.y, life: 195, maxLife: 195, maxR: Math.hypot(GW, GH) * 0.85, color: '#ff6666' });
        s.flashAlpha = Math.max(s.flashAlpha, 0.45);
        s.flashColor = '#ff3333';
        for (let i = 0; i < 26; i++) {
          const a = (i / 26) * Math.PI * 2;
          const sp = 260 + Math.random() * 220;
          s.particles.push({ x: p.x, y: p.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 4 + Math.random() * 5, color: `hsl(${0 + Math.random() * 12},100%,${55 + Math.random() * 15}%)`, life: 36, maxLife: 36 });
        }
      }
      p.y = GH + 200;
    }
  }
  s.powerUps = s.powerUps.filter(p => p.y < GH + 100);
  if (s.frame % 600 === 0) {
    const types: ('SHIELD' | 'RAPID' | 'BOMB')[] = ['SHIELD', 'RAPID', 'BOMB'];
    s.powerUps.push({ x: GW * 0.15 + Math.random() * GW * 0.3, y: -30, vy: 100, type: types[Math.floor(Math.random() * types.length)], r: 28 });
  }

  for (const p of s.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vx *= 0.94; p.vy *= 0.94;
    p.life--;
  }
  s.particles = s.particles.filter(p => p.life > 0);

  for (const sw of s.shockwaves) { sw.life--; }
  s.shockwaves = s.shockwaves.filter(sw => sw.life > 0);

  s.screenShake = Math.max(0, s.screenShake - 1);
  s.flashAlpha = Math.max(0, s.flashAlpha - 0.022);
  s.phaseTransition = Math.max(0, s.phaseTransition - 1);
}

type JacareCache = Partial<Record<MinionType, HTMLCanvasElement>>;

function buildJacareCache(jacare: HTMLImageElement): JacareCache {
  if (!jacare.complete || jacare.naturalWidth === 0) return {};
  const FILTERS: Record<MinionType, string> = {
    normal:  'none',
    fast:    'hue-rotate(180deg) saturate(1.6) brightness(1.05)',
    tank:    'hue-rotate(-30deg) saturate(0.5) brightness(0.7)',
    shooter: 'hue-rotate(260deg) saturate(1.8)',
    elite:   'hue-rotate(40deg) saturate(2.2) brightness(1.15)',
  };
  const cache: JacareCache = {};
  const types: MinionType[] = ['normal', 'fast', 'tank', 'shooter', 'elite'];
  for (const t of types) {
    const c = document.createElement('canvas');
    c.width = jacare.naturalWidth;
    c.height = jacare.naturalHeight;
    const cctx = c.getContext('2d');
    if (!cctx) continue;
    cctx.filter = FILTERS[t];
    cctx.drawImage(jacare, 0, 0);
    cache[t] = c;
  }
  return cache;
}

function render(ctx: CanvasRenderingContext2D, s: GState, imgs: { boss: HTMLImageElement; bg: HTMLVideoElement; player: HTMLImageElement; paw: HTMLImageElement; jacare: HTMLImageElement; gameOver: HTMLImageElement; parabens: HTMLImageElement; explosion: HTMLImageElement; shield: HTMLImageElement; rapid: HTMLImageElement; bomb: HTMLImageElement }, jacareCache: JacareCache) {
  const stopShake = s.lost || s.won;
  const phaseShake = stopShake ? 0 : (s.boss.phase === 3 ? 4 : s.boss.phase === 2 ? 2 : 0);
  const shX = !stopShake ? ((s.screenShake > 0 ? (Math.random() - 0.5) * s.screenShake * 1.5 : 0) + (phaseShake ? (Math.random() - 0.5) * phaseShake : 0)) : 0;
  const shY = !stopShake ? ((s.screenShake > 0 ? (Math.random() - 0.5) * s.screenShake * 1.5 : 0) + (phaseShake ? (Math.random() - 0.5) * phaseShake : 0)) : 0;
  ctx.save();
  ctx.translate(shX, shY);

  if (imgs.bg.readyState >= 2) {
    ctx.drawImage(imgs.bg, 0, 0, GW, GH);
    ctx.fillStyle = s.boss.phase === 3 ? 'rgba(30,0,0,0.55)' : 'rgba(0,0,0,0.35)';
    ctx.fillRect(0, 0, GW, GH);
  } else {
    ctx.fillStyle = '#1a0a2e';
    ctx.fillRect(0, 0, GW, GH);
  }

  if (s.boss.phase >= 2 && s.frame % 4 === 0) {
    const count = s.boss.phase === 3 ? 5 : 2;
    for (let i = 0; i < count; i++) {
      ctx.strokeStyle = `rgba(${Math.random() > 0.5 ? '255,0,0' : '0,200,255'},${0.2 + Math.random() * 0.2})`;
      ctx.lineWidth = 1 + Math.random() * 5;
      const y = Math.random() * GH;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(GW, y); ctx.stroke();
    }
  }

  if (s.boss.phase === 3) {
    ctx.save();
    ctx.globalAlpha = 0.04 + Math.sin(s.boss.attackTimer * 0.1) * 0.02;
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(0, 0, GW, GH);
    ctx.restore();
  }

  for (const pu of s.powerUps) {
    const COLS: Record<string, string> = { SHIELD: '#ff3333', RAPID: '#22cc44', BOMB: '#ff4400' };
    const ICONS: Record<string, string> = { SHIELD: '🛡', RAPID: '⚡', BOMB: '💣' };
    ctx.save();
    if (pu.type === 'SHIELD' && imgs.shield.complete && imgs.shield.naturalWidth > 0) {
      ctx.shadowBlur = 20; ctx.shadowColor = COLS[pu.type];
      const sz = pu.r * 4;
      ctx.drawImage(imgs.shield, pu.x - sz / 2, pu.y - sz / 2, sz, sz);
    } else if (pu.type === 'RAPID' && imgs.rapid.complete && imgs.rapid.naturalWidth > 0) {
      ctx.shadowBlur = 20; ctx.shadowColor = COLS[pu.type];
      const sz = pu.r * 4;
      const aspect = imgs.rapid.naturalWidth / imgs.rapid.naturalHeight;
      const drawW = sz * aspect;
      const drawH = sz;
      ctx.drawImage(imgs.rapid, pu.x - drawW / 2, pu.y - drawH / 2, drawW, drawH);
    } else if (pu.type === 'BOMB' && imgs.bomb.complete && imgs.bomb.naturalWidth > 0) {
      ctx.shadowBlur = 20; ctx.shadowColor = COLS[pu.type];
      const sz = pu.r * 3.6;
      const aspect = imgs.bomb.naturalWidth / imgs.bomb.naturalHeight;
      const drawW = aspect >= 1 ? sz : sz * aspect;
      const drawH = aspect >= 1 ? sz / aspect : sz;
      ctx.drawImage(imgs.bomb, pu.x - drawW / 2, pu.y - drawH / 2, drawW, drawH);
    } else {
      ctx.shadowBlur = 20; ctx.shadowColor = COLS[pu.type];
      ctx.beginPath(); ctx.arc(pu.x, pu.y, pu.r, 0, Math.PI * 2);
      ctx.fillStyle = COLS[pu.type]; ctx.fill();
      ctx.strokeStyle = 'white'; ctx.lineWidth = 3; ctx.stroke();
      ctx.font = `${pu.r * 1.1}px serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(ICONS[pu.type], pu.x, pu.y);
    }
    ctx.restore();
  }

  for (const p of s.particles) {
    ctx.save();
    ctx.globalAlpha = p.life / p.maxLife;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color; ctx.fill();
    ctx.restore();
  }

  for (const b of s.bullets) {
    ctx.save();
    if (b.isPaw && imgs.paw.complete && imgs.paw.naturalWidth > 0) {
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rotation ?? 0);
      ctx.drawImage(imgs.paw, -b.r, -b.r, b.r * 2, b.r * 2);
    } else {
      ctx.shadowBlur = 18; ctx.shadowColor = b.color;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = b.color; ctx.fill();
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = 'white'; ctx.fill();
    }
    ctx.restore();
  }

  for (const m of s.minions) {
    const stat = MINION_STATS[m.type];
    const drawW = m.r * 3.2;
    const drawH = drawW * 0.78;
    ctx.save();
    const cached = jacareCache[m.type];
    if (cached) {
      ctx.translate(m.x + drawW / 2, m.y - drawH / 2);
      ctx.scale(-1, 1);
      ctx.drawImage(cached, 0, 0, drawW, drawH);
    } else if (imgs.jacare.complete && imgs.jacare.naturalWidth > 0) {
      ctx.translate(m.x + drawW / 2, m.y - drawH / 2);
      ctx.scale(-1, 1);
      ctx.drawImage(imgs.jacare, 0, 0, drawW, drawH);
    } else {
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = stat.color; ctx.fill();
    }
    ctx.restore();
    if (m.maxHp > 60 && m.hp < m.maxHp) {
      const w = m.r * 2;
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(m.x - w / 2, m.y - m.r - 12, w, 5);
      ctx.fillStyle = '#ff4444';
      ctx.fillRect(m.x - w / 2, m.y - m.r - 12, w * (m.hp / m.maxHp), 5);
      ctx.restore();
    }
  }

  for (const sw of s.shockwaves) {
    const t = 1 - sw.life / sw.maxLife;
    const r = sw.maxR * (1 - Math.pow(1 - t, 3));
    const alpha = Math.max(0, 1 - t);
    ctx.save();
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = sw.color;
    ctx.lineWidth = 14 * (1 - t * 0.6);
    ctx.shadowBlur = 30;
    ctx.shadowColor = sw.color;
    ctx.beginPath(); ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = alpha * 0.35;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(sw.x, sw.y, r * 0.78, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  for (const pb of s.playerBullets) {
    ctx.save();
    const color = pb.isRapid ? '#22ff66' : '#ffff66';
    ctx.shadowBlur = 12; ctx.shadowColor = color;
    ctx.beginPath(); ctx.arc(pb.x, pb.y, pb.r, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.restore();
  }

  const isShield = s.frame < s.player.shieldExpiry;
  const playerAlpha = s.player.invincible > 0 ? (s.frame % 6 < 3 ? 0.3 : 1) : 1;
  ctx.save();
  ctx.globalAlpha = playerAlpha;
  if (isShield) {
    ctx.beginPath(); ctx.arc(s.player.x, s.player.y, s.player.r + 18, 0, Math.PI * 2);
    ctx.strokeStyle = '#ff3333'; ctx.lineWidth = 5;
    ctx.shadowBlur = 25; ctx.shadowColor = '#ff3333'; ctx.stroke();
  }
  if (imgs.player.complete && imgs.player.naturalWidth > 0) {
    const pw = 130, ph = 130;
    ctx.drawImage(imgs.player, s.player.x - pw / 2, s.player.y - ph / 2, pw, ph);
  } else {
    ctx.beginPath(); ctx.arc(s.player.x, s.player.y, s.player.r, 0, Math.PI * 2);
    ctx.fillStyle = '#44ff44'; ctx.fill();
  }
  ctx.restore();

  const bobOff = Math.sin(s.boss.bobTimer * 1.6) * 22;
  const bossW = 600, bossH = 760;
  const deathShakeX = s.won ? (Math.random() - 0.5) * 36 : 0;
  const deathShakeY = s.won ? (Math.random() - 0.5) * 36 : 0;
  const bossCX = s.boss.hp > 0 ? s.boss.x : s.boss.x + deathShakeX;
  const bossCY = s.boss.y + (s.won ? deathShakeY : 0);
  const bossDrawX = bossCX - bossW / 2;
  const bossDrawY = bossCY - bossH / 2;

  function drawBossImage(ox = 0, oy = 0, w = bossW, h = bossH) {
    ctx.save();
    ctx.translate(bossDrawX + ox + w, bossDrawY + oy);
    ctx.scale(-1, 1);
    ctx.drawImage(imgs.boss, 0, 0, w, h);
    ctx.restore();
  }

  const isImmune = s.frame < s.boss.immuneUntil;
  if (s.won && imgs.boss.complete && imgs.boss.naturalWidth > 0) {
    const wonElapsed = s.frame - s.boss.wonFrame;
    const fadeStart = 340;
    const fadeEnd = 420;
    const bossAlpha = wonElapsed < fadeStart ? 0.92 : Math.max(0, 0.92 * (1 - (wonElapsed - fadeStart) / (fadeEnd - fadeStart)));
    if (bossAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = bossAlpha;
      ctx.shadowBlur = 40 + Math.random() * 30;
      ctx.shadowColor = '#ff4400';
      drawBossImage();
      ctx.restore();
    }
  }

  if (s.boss.hp > 0) {
    if (isImmune) {
      const pulse = 0.5 + 0.5 * Math.sin(s.frame * 0.25);
      ctx.save();
      ctx.beginPath();
      ctx.arc(bossCX, bossCY, 330 + pulse * 24, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(100,200,255,${0.5 + pulse * 0.4})`;
      ctx.lineWidth = 10 + pulse * 8;
      ctx.shadowBlur = 50; ctx.shadowColor = '#00ccff';
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    if (s.boss.glitchTimer > 0) {
      ctx.globalAlpha = 0.55;
      if (imgs.boss.complete && imgs.boss.naturalWidth > 0) {
        drawBossImage(12, -6);
        ctx.globalCompositeOperation = 'difference';
        drawBossImage(-12, 6);
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
    }
    if (imgs.boss.complete && imgs.boss.naturalWidth > 0) {
      if (s.phaseTransition > 50) {
        ctx.shadowBlur = 50; ctx.shadowColor = '#ff0000';
        drawBossImage();
      } else {
        if (s.boss.phase === 3) {
          ctx.shadowBlur = 30 + Math.sin(s.boss.attackTimer * 0.15) * 15;
          ctx.shadowColor = '#ff0000';
        }
        drawBossImage();
      }
    } else {
      ctx.fillStyle = '#ff4400';
      ctx.beginPath(); ctx.arc(bossCX, bossCY, 260, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  for (const ex of s.explosions) {
    const t = 1 - ex.life / ex.maxLife;
    const alpha = Math.max(0, 1 - t * t);
    const size = ex.maxR * 2 * (0.4 + t * 0.6);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(ex.x, ex.y);
    ctx.rotate(ex.rotation);
    if (imgs.explosion.complete && imgs.explosion.naturalWidth > 0) {
      ctx.drawImage(imgs.explosion, -size / 2, -size / 2, size, size);
    }
    ctx.restore();
  }

  if (s.phaseTransition > 0) {
    const alpha = Math.min(1, s.phaseTransition / 40);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 110px Arial Black, Arial';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowBlur = 35; ctx.shadowColor = '#ff4400';
    ctx.fillStyle = '#ff4400';
    ctx.fillText(`FASE ${s.boss.phase}!`, GW / 2, GH / 2);
    ctx.restore();
  }

  if (s.flashAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = s.flashAlpha;
    ctx.fillStyle = s.flashColor;
    ctx.fillRect(0, 0, GW, GH);
    ctx.restore();
  }

  if (s.lost) {
    const elapsed = s.frame - s.boss.lostFrame;
    ctx.save();
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, GW, GH);
    ctx.restore();

    if (imgs.gameOver.complete && imgs.gameOver.naturalWidth > 0) {
      const imgAlpha = 1;
      if (imgAlpha > 0) {
        const pw = 800;
        const ph = pw * (imgs.gameOver.naturalHeight / imgs.gameOver.naturalWidth);
        const px = GW / 2 - pw / 2;
        const py = GH / 2 - ph / 2;
        const glow = 35 + Math.sin(s.frame * 0.1) * 18;
        ctx.save();
        ctx.globalAlpha = imgAlpha;
        for (let i = 0; i < 3; i++) {
          ctx.shadowBlur = glow * (i + 1);
          ctx.shadowColor = '#ff0000';
          ctx.drawImage(imgs.gameOver, px, py, pw, ph);
        }
        ctx.restore();
      }
    }
  }

  if (s.won) {
    const wonElapsed = s.frame - s.boss.wonFrame;
    if (wonElapsed > 480) {
      const blackAlpha = Math.min(1, (wonElapsed - 480) / 60);
      ctx.save();
      ctx.globalAlpha = blackAlpha;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, GW, GH);
      ctx.restore();

      if (wonElapsed > 540 && imgs.parabens.complete && imgs.parabens.naturalWidth > 0) {
        const fadeIn = Math.min(1, (wonElapsed - 540) / 60);
        const imgAlpha = fadeIn;
        if (imgAlpha > 0) {
          const pw = 800;
          const ph = pw * (imgs.parabens.naturalHeight / imgs.parabens.naturalWidth);
          const px = GW / 2 - pw / 2;
          const py = GH / 2 - ph / 2;
          const glow = 40 + Math.sin(s.frame * 0.1) * 20;
          ctx.save();
          ctx.globalAlpha = imgAlpha;
          for (let i = 0; i < 3; i++) {
            ctx.shadowBlur = glow * (i + 1);
            ctx.shadowColor = 'white';
            ctx.drawImage(imgs.parabens, px, py, pw, ph);
          }
          ctx.restore();
        }
      }
    }
  }

  ctx.restore();
}

export default function BossFightCanvas({ onComplete, onBack, paused = false }: Props) {
  const pausedRef = useRef(paused);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GState>(makeState());
  const imgsRef = useRef<{ boss: HTMLImageElement; bg: HTMLVideoElement; player: HTMLImageElement; paw: HTMLImageElement; explosion: HTMLImageElement; parabens: HTMLImageElement; gameOver: HTMLImageElement; jacare: HTMLImageElement; shield: HTMLImageElement; rapid: HTMLImageElement; bomb: HTMLImageElement } | null>(null);
  const jacareCacheRef = useRef<JacareCache>({});
  const rafRef = useRef<number>(0);
  const callbackCalledRef = useRef(false);
  const stopMusicRef = useRef<(() => void) | null>(null);
  const cheerSoundRef = useRef<HTMLAudioElement | null>(null);
  const cheerPlayedRef = useRef(false);
  const deathSoundRef = useRef<HTMLAudioElement | null>(null);
  const deathSoundPlayedRef = useRef(false);
  const uiDeathScreenSetRef = useRef(false);
  const [uiHp, setUiHp] = useState(5);
  const [uiBossHp, setUiBossHp] = useState(20000);
  const [uiPhase, setUiPhase] = useState<1 | 2 | 3>(1);
  const [uiScore, setUiScore] = useState(0);
  const [uiRapid, setUiRapid] = useState(false);
  const [uiShield, setUiShield] = useState(false);
  const [uiVictoryScreen, setUiVictoryScreen] = useState(false);
  const [uiDeathScreen, setUiDeathScreen] = useState(false);

  useEffect(() => {
    const bossImg = new Image(); bossImg.src = bossImgSrc;
    const playerImg = new Image(); playerImg.src = playerImgSrc;
    const pawImg = new Image(); pawImg.src = pawImgSrc;
    const bgVideo = document.createElement('video');
    bgVideo.src = bgVideoSrc;
    bgVideo.loop = true;
    bgVideo.muted = true;
    bgVideo.playsInline = true;
    bgVideo.preload = 'auto';
    bgVideo.volume = 0;
    (bgVideo as any).disableRemotePlayback = true;
    bgVideo.setAttribute('muted', '');
    bgVideo.setAttribute('playsinline', '');
    bgVideo.load();
    let videoCanPlay = false;
    const tryPlayVideo = () => {
      if (pausedRef.current) return;
      bgVideo.muted = true;
      const p = bgVideo.play();
      if (p) p.catch(() => {});
    };
    bgVideo.addEventListener('canplay', () => { videoCanPlay = true; tryPlayVideo(); }, { once: true });
    const resumeIfNeeded = () => {
      if (!pausedRef.current && videoCanPlay && bgVideo.paused) {
        tryPlayVideo();
      }
    };
    bgVideo.addEventListener('pause', resumeIfNeeded);
    bgVideo.addEventListener('ended', () => { try { bgVideo.currentTime = 0; } catch {} resumeIfNeeded(); });
    bgVideo.addEventListener('stalled', resumeIfNeeded);
    bgVideo.addEventListener('waiting', resumeIfNeeded);
    const bgKeepAlive = window.setInterval(resumeIfNeeded, 1000);
    const explosionImg = new Image(); explosionImg.src = explosionImgSrc;
    const parabensImg = new Image(); parabensImg.src = parabensSrc;
    const gameOverImg = new Image(); gameOverImg.src = gameOverImgSrc;
    const jacareImg = new Image(); jacareImg.src = jacareImgSrc;
    jacareImg.addEventListener('load', () => { jacareCacheRef.current = buildJacareCache(jacareImg); }, { once: true });
    if (jacareImg.complete && jacareImg.naturalWidth > 0) jacareCacheRef.current = buildJacareCache(jacareImg);
    const shieldImg = new Image(); shieldImg.src = shieldImgSrc;
    const rapidImg = new Image(); rapidImg.src = rapidImgSrc;
    const bombImg = new Image(); bombImg.src = bombImgSrc;
    imgsRef.current = { boss: bossImg, bg: bgVideo, player: playerImg, paw: pawImg, explosion: explosionImg, parabens: parabensImg, gameOver: gameOverImg, jacare: jacareImg, shield: shieldImg, rapid: rapidImg, bomb: bombImg };

    const bossMusic = new Audio(bossMusicSrc);
    bossMusic.loop = true;
    bossMusic.volume = 0.7;
    bossMusic.preload = 'auto';
    bossMusic.load();
    const bossMusicRef = bossMusic;

    const cheer = new Audio(cheerSrc);
    cheer.volume = 1.0;
    cheerSoundRef.current = cheer;

    const deathSnd = new Audio(deathSoundSrc);
    deathSnd.volume = 1.0;
    deathSnd.preload = 'auto';
    deathSnd.load();
    deathSoundRef.current = deathSnd;

    const hitPool = Array.from({ length: 4 }, () => {
      const a = new Audio(hitSoundSrc);
      a.volume = 1.0;
      a.preload = 'auto';
      a.load();
      return a;
    });
    let hitIdx = 0;
    const playHitSound = () => {
      const a = hitPool[hitIdx++ % hitPool.length];
      try { a.currentTime = 0; } catch {}
      a.play().catch(() => {});
    };

    const phaseSnd = new Audio(phaseSoundSrc);
    phaseSnd.volume = 1.0;
    phaseSnd.preload = 'auto';
    phaseSnd.load();
    const playPhaseSound = () => {
      try { phaseSnd.currentTime = 0; } catch {}
      phaseSnd.play().catch(() => {});
    };

    const bombSnd = new Audio(bombSoundSrc);
    bombSnd.volume = 1.0;
    bombSnd.preload = 'auto';
    bombSnd.load();
    const playBombSound = () => {
      try { bombSnd.currentTime = 0; } catch {}
      bombSnd.play().catch(() => {});
    };

    const rapidSnd = new Audio(rapidSoundSrc);
    rapidSnd.volume = 1.0;
    rapidSnd.preload = 'auto';
    rapidSnd.load();
    const playRapidSound = () => {
      try { rapidSnd.currentTime = 0; } catch {}
      rapidSnd.play().catch(() => {});
    };

    const shieldSnd = new Audio(rapidSoundSrc);
    shieldSnd.volume = 1.0;
    shieldSnd.preload = 'auto';
    shieldSnd.load();
    const playShieldSound = () => {
      try { shieldSnd.currentTime = 0; } catch {}
      shieldSnd.play().catch(() => {});
    };

    stopMusicRef.current = () => {
      bossMusicRef.pause();
      bgVideo.pause();
    };

    const explosionSounds = Array.from({ length: 4 }, () => {
      const a = new Audio(explosionSoundSrc);
      a.volume = 0.9;
      return a;
    });
    let explosionSoundIdx = 0;
    const playExplosionSound = () => {
      const s = explosionSounds[explosionSoundIdx % explosionSounds.length];
      explosionSoundIdx++;
      s.currentTime = 0;
      s.play().catch(() => {});
    };

    let voiceTimeout: ReturnType<typeof setTimeout>;
    let currentVoice: HTMLAudioElement | null = null;
    let voiceStopped = false;
    const voiceAudioCtx = new AudioContext();

    const scheduleNextVoice = () => {
      if (voiceStopped) return;
      const delay = 8000 + Math.random() * 15000;
      voiceTimeout = setTimeout(() => {
        if (voiceStopped) return;
        const src = bossVoices[Math.floor(Math.random() * bossVoices.length)];
        const audio = new Audio(src);
        audio.crossOrigin = 'anonymous';
        audio.volume = 1.0;
        currentVoice = audio;
        const source = voiceAudioCtx.createMediaElementSource(audio);
        const gainNode = voiceAudioCtx.createGain();
        gainNode.gain.value = 3.5;
        source.connect(gainNode);
        gainNode.connect(voiceAudioCtx.destination);
        if (voiceAudioCtx.state === 'suspended') voiceAudioCtx.resume();
        audio.play().catch(() => {});
        audio.addEventListener('ended', () => {
          currentVoice = null;
          scheduleNextVoice();
        });
      }, delay);
    };

    // scheduleNextVoice will be kicked off from the loop on the first non-paused frame

    const s = stateRef.current;
    const onKD = (e: KeyboardEvent) => {
      s.keys.add(e.code);
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    };
    const onKU = (e: KeyboardEvent) => s.keys.delete(e.code);
    window.addEventListener('keydown', onKD);
    window.addEventListener('keyup', onKU);

    let lastTs = 0;
    let mediaStarted = false;

    const loop = (ts: number) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;
      const st = stateRef.current;
      const canvas = canvasRef.current;
      if (!canvas) { rafRef.current = requestAnimationFrame(loop); return; }
      const ctx = canvas.getContext('2d')!;

      if (pausedRef.current) {
        if (imgsRef.current) render(ctx, st, imgsRef.current, jacareCacheRef.current);
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      if (!mediaStarted) {
        mediaStarted = true;
        bossMusicRef.play().catch(() => {});
        if (videoCanPlay) tryPlayVideo();
        scheduleNextVoice();
      }

      if (!st.won && !st.lost) update(st, dt, () => {
        if (!deathSoundPlayedRef.current) {
          deathSoundPlayedRef.current = true;
          stopMusicRef.current?.();
          voiceStopped = true;
          clearTimeout(voiceTimeout);
          if (currentVoice) { currentVoice.pause(); currentVoice = null; }
          const ds = deathSoundRef.current;
          if (ds) { try { ds.currentTime = 0; } catch {} ds.play().catch(() => {}); }
        }
      }, playHitSound, playPhaseSound, playBombSound, playRapidSound, playShieldSound);
      else if (st.won) updateWonExplosions(st, playExplosionSound);
      else if (st.lost) { st.frame++; }
      if (imgsRef.current) render(ctx, st, imgsRef.current, jacareCacheRef.current);

      if (st.frame % 8 === 0) {
        setUiHp(st.player.hp);
        setUiBossHp(st.boss.hp);
        setUiPhase(st.boss.phase);
        setUiScore(st.score);
        setUiRapid(st.frame < st.player.rapidExpiry);
        setUiShield(st.frame < st.player.shieldExpiry);
      }

      if (st.won) {
        const wonElapsed = st.frame - st.boss.wonFrame;
        if (wonElapsed === 480) {
          setUiVictoryScreen(true);
          stopMusicRef.current?.();
          voiceStopped = true;
          clearTimeout(voiceTimeout);
          if (currentVoice) { currentVoice.pause(); currentVoice = null; }
        }
        if (wonElapsed === 545 && !cheerPlayedRef.current) {
          cheerPlayedRef.current = true;
          cheerSoundRef.current?.play().catch(() => {});
        }
      }

      if (st.lost) {
        if (!uiDeathScreenSetRef.current) {
          uiDeathScreenSetRef.current = true;
          setUiDeathScreen(true);
          stopMusicRef.current?.();
          voiceStopped = true;
          clearTimeout(voiceTimeout);
          if (currentVoice) { currentVoice.pause(); currentVoice = null; }
        }
        if (!deathSoundPlayedRef.current) {
          deathSoundPlayedRef.current = true;
          deathSoundRef.current?.play().catch(() => {});
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('keydown', onKD);
      window.removeEventListener('keyup', onKU);
      window.clearInterval(bgKeepAlive);
      if (imgsRef.current?.bg) {
        imgsRef.current.bg.pause();
        imgsRef.current.bg.currentTime = 0;
      }
      bossMusicRef.pause();
      bossMusicRef.currentTime = 0;
      voiceStopped = true;
      clearTimeout(voiceTimeout);
      if (currentVoice) {
        currentVoice.pause();
        currentVoice.currentTime = 0;
        currentVoice = null;
      }
      voiceAudioCtx.close().catch(() => {});
    };
  }, []);

  const BOSS_MAX = 20000;
  const bossHpPct = Math.max(0, uiBossHp / BOSS_MAX);

  return (
    <div
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: (uiDeathScreen || uiVictoryScreen) ? 'pointer' : 'default' }}
      onClick={() => {
        if (callbackCalledRef.current) return;
        if (uiDeathScreen) {
          callbackCalledRef.current = true;
          onComplete(false, stateRef.current.score);
        } else if (uiVictoryScreen) {
          callbackCalledRef.current = true;
          onComplete(true, stateRef.current.score);
        }
      }}
    >
      <canvas ref={canvasRef} width={GW} height={GH} style={{ width: '100%', height: '100%', display: 'block' }} />

      {/* HUD */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: (uiVictoryScreen || uiDeathScreen) ? 0 : 1, transition: 'opacity 0.5s' }}>
        {/* Boss HP bar */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ width: '900px' }}>
          <div className="flex items-center gap-3">
            <span className="text-white font-bold drop-shadow-lg" style={{ fontSize: '32px' }}>
              BOSS — FASE {uiPhase}
            </span>
            {uiPhase === 2 && <span className="text-orange-400 font-bold animate-pulse" style={{ fontSize: '26px' }}>⚠ FASE 2</span>}
            {uiPhase === 3 && <span className="text-red-500 font-bold animate-pulse" style={{ fontSize: '26px' }}>💀 FASE FINAL</span>}
          </div>
          <div className="w-full rounded-full overflow-hidden border-4 border-white/40" style={{ height: '36px', background: 'rgba(0,0,0,0.6)' }}>
            <div
              className="h-full rounded-full transition-all duration-100"
              style={{
                width: `${bossHpPct * 100}%`,
                background: uiPhase === 3 ? 'linear-gradient(90deg,#ff0000,#ff6600)' : uiPhase === 2 ? 'linear-gradient(90deg,#ff6600,#ffaa00)' : 'linear-gradient(90deg,#22cc44,#88ff44)',
                boxShadow: `0 0 16px ${uiPhase === 3 ? '#ff0000' : '#ff8800'}`,
              }}
            />
          </div>
        </div>

        {/* Player HP */}
        <div className="absolute bottom-8 left-8 flex flex-col gap-3">
          <span className="text-white font-bold drop-shadow-lg" style={{ fontSize: '28px' }}>VIDA</span>
          <div className="flex gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <img
                key={i}
                src={lifeImgSrc}
                alt="Life"
                data-testid={`img-life-${i}`}
                style={{
                  width: '48px', height: '48px',
                  objectFit: 'contain',
                  opacity: i < uiHp ? 1 : 0.2,
                  filter: i < uiHp ? 'drop-shadow(0 0 8px rgba(255,200,80,0.8))' : 'grayscale(1)',
                  transition: 'opacity 0.2s, filter 0.2s',
                }}
              />
            ))}
          </div>
        </div>

        {/* Score */}
        <div className="absolute bottom-8 right-8 flex flex-col items-end gap-1">
          <span className="text-yellow-400 font-bold drop-shadow-lg" style={{ fontSize: '28px' }}>SCORE</span>
          <span className="text-white font-bold drop-shadow-lg" style={{ fontSize: '44px' }}>{uiScore.toLocaleString()}</span>
        </div>

        {/* Power-up indicators */}
        <div className="absolute top-8 right-8 flex flex-col gap-2">
          {uiRapid && <div className="text-yellow-400 font-bold animate-pulse drop-shadow-lg" style={{ fontSize: '30px' }}>⚡ RAPID FIRE</div>}
          {uiShield && <div className="text-red-500 font-bold animate-pulse drop-shadow-lg" style={{ fontSize: '30px' }}>🛡 ESCUDO</div>}
        </div>

        {/* Controls hint */}
        <div className="absolute top-8 left-8 text-white/60 flex flex-col gap-1" style={{ fontSize: '22px' }}>
          <span>WASD → Mover</span>
          <span>E / Espaço → Atirar</span>
        </div>
      </div>

      {/* Back button */}
      <button
        data-testid="button-back-boss"
        onClick={onBack}
        className="absolute top-8 left-8 z-50 bg-red-600 hover:bg-red-500 text-white font-display text-3xl px-8 py-5 rounded-full border-4 border-red-900 shadow-[0_8px_0_rgb(127,29,29),0_0_30px_rgba(220,38,38,0.6)] hover:shadow-[0_4px_0_rgb(127,29,29),0_0_50px_rgba(220,38,38,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest pointer-events-auto"
        style={{ opacity: (uiVictoryScreen || uiDeathScreen) ? 0 : 1, pointerEvents: (uiVictoryScreen || uiDeathScreen) ? 'none' : 'auto' }}
      >
        ← VOLTAR
      </button>

    </div>
  );
}
