import React, { useRef, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSubmitScore } from '@/hooks/use-scores';
import confetti from 'canvas-confetti';
import { Loader2, Trophy, RotateCcw, Play } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import BossFightCanvas from './BossFightCanvas';

// Assets
import bgImgSrc from "@assets/ded2c1d9-8505-416a-bef9-81bfd1cd1025_1769096804264.png";
import paraNightBgSrc from "@assets/c0c38c87-75db-44c2-b7c5-2da974cce145_1776825273229.png";
import esticaVeiaNightBgSrc from "@assets/691b4fa5-bb08-4828-93e5-4d537a685f21_1776976298632.png";
import repolhoFishImgSrc from "@assets/content-removebg-preview_(6)_1776970517979.png";
import lifeImgSrc from "@assets/content-removebg-preview_(16)_1776815666235.png";
import playerImgSrc from "@assets/Captura_de_tela_2026-01-22_123415_1769096914916.png";
import enemyImgSrc from "@assets/jacare-para-colorir-removebg-preview_1769096945568.png";

import itemImgSrc from "@assets/OIP__2_-removebg-preview_1769098478584.png";
import explosionItemImgSrc from "@assets/s221128-pipe-with-le-mainpreview-204bf31fec7d7e2f116537077e3a6_1769100576691.png";
import bgMusicSrc from "@assets/(Instrumental)_1769099520407.mp3";
import beachMusicSrc from "@assets/(Instrumental)_(1)_1769195366042.mp3";

import mapImgSrc from "@/assets/new_map.png";
import beachBgImgSrc from "@assets/f612e162-2660-49ef-98a6-17bcb3b75eea_1769194087021.png";
import griloBgImgSrc from "@assets/20c4d640-9ef1-4a70-8b7d-d27792813797_1769392531480.png";
import griloMusicSrc from "@assets/(Instrumental)_(4)_1769392603493.mp3";
import griloNormalImgSrc from "@assets/content-removebg-preview_1769392709703.png";
import griloYellowImgSrc from "@assets/content-removebg-preview_(3)_1769392829868.png";
import griloBlueImgSrc from "@assets/content-removebg-preview_(2)_1769392848239.png";
import griloRedImgSrc from "@assets/content-removebg-preview_(1)_1769392758373.png";
import trollItemImgSrc from "@assets/WhatsApp_Image_2026-01-26_at_15.58.07_1769648284015.jpeg";
import paperBallImgSrc from "@assets/bola-de-papel-arrugada-54106101-removebg-preview_1776201129724.png";
import trollSoundSrc from "@assets/discord-notification_1769647575235.mp3";
import popup1ImgSrc from "@assets/Captura_de_tela_2026-01-28_205708_1769645224038.png";
import popup2ImgSrc from "@assets/Captura_de_tela_2026-01-28_205638_1769645245142.png";
import popup3ImgSrc from "@assets/Captura_de_tela_2026-01-28_205621_1769645256216.png";
import popup4ImgSrc from "@assets/Captura_de_tela_2026-01-28_205553_1769645270359.png";
import popup5ImgSrc from "@assets/Captura_de_tela_2026-01-28_205541_1769645281226.png";
import popup6ImgSrc from "@assets/Captura_de_tela_2026-01-28_205526_1769645299890.png";
import popup7ImgSrc from "@assets/Captura_de_tela_2025-07-05_132439_1769645335821.png";
import popup8ImgSrc from "@assets/Captura_de_tela_2026-01-07_181133_1769645353027.png";
import popup9ImgSrc from "@assets/Captura_de_tela_2026-01-07_181115_1769645353030.png";
import popup10ImgSrc from "@assets/Captura_de_tela_2026-01-07_180734_1769645353033.png";
import popup11ImgSrc from "@assets/Captura_de_tela_2025-04-12_102208_1769645406295.png";
import popup12ImgSrc from "@assets/Captura_de_tela_2025-02-07_194346_1769645476370.png";
import popup13ImgSrc from "@assets/Captura_de_tela_2025-02-07_183335_1769645495374.png";
import popup14ImgSrc from "@assets/Captura_de_tela_2025-01-30_175238_1769645525964.png";
import popup15ImgSrc from "@assets/Captura_de_tela_2024-12-30_232404_1769645582810.png";
import popup16ImgSrc from "@assets/Captura_de_tela_2024-08-12_181228_1769645693028.png";
import popup17ImgSrc from "@assets/Captura_de_tela_2024-08-10_232629_1769645717171.png";
import popup18ImgSrc from "@assets/743c25e7-c108-49de-ba83-afa33baa0001_1769829283836.png";
import breadTextImgSrc from "@assets/bread-text.png";
import canoTextImgSrc from "@assets/cano-text.png";
import energyTextImgSrc from "@assets/energy-text.png";
import number6TextImgSrc from "@assets/number6-text.png";
import repolhoTextImgSrc from "@assets/repolho-text.png";
import tenisTextImgSrc from "@assets/tenis-text.png";
import fuelTextImgSrc from "@assets/fuel-text.png";
import umbrellaTextImgSrc from "@assets/umbrella-text.png";
import fuelBoostSoundSrc from "@assets/ghast-fireball-minecraft-sound-sound-effect-for-editing_1769745710276.mp3";
import fuelExplosionSoundSrc from "@assets/minecraft-explosion-green-screen_(mp3cut.net)_1769745483634.mp3";
import repolhoCollectSoundSrc from "@assets/baby_familia_dinossauro_nao_e_a_mamae_2_1769737856630.mp3";
import repolhoMusicSrc from "@assets/Repolhooooooo_1776973299517.mp3";
import shoeCollectSoundSrc from "@assets/goofy-ah-laugh_(mp3cut.net)_1769747300722.mp3";
import gameOverPouSoundSrc from "@assets/ack_1769745993111.mp3";
import guitarShotSoundSrc from "@assets/skull-guitar_1769738441884.mp3";
import bassShotSoundSrc from "@assets/slap_bass-90288_1769738779319.mp3";
import laserShotSoundSrc from "@assets/roblox-laser-gun_1769739126230.mp3";
import defaultShotSoundSrc from "@assets/064-laser-thum_hYpSdXS_1769739903541.mp3";
import canoSoundSrc from "@assets/fart-with-reverb_1769740335412.mp3";
import energyCollectSoundSrc from "@assets/sabor-energetico_wa8hCOk_(mp3cut.net)_1769740647132.mp3";
import breadCollectSoundSrc from "@assets/lula-a-gente-gosta-de-pao-com-mortadela_(mp3cut.net)_1769740860787.mp3";
import number6CollectSoundSrc from "@assets/Burrones_emo_(2)_(1)_(mp3cut.net)_1769741166531.mp3";
import umbrellaCollectSoundSrc from "@assets/ABRAM_OS_MARES!_(2)_(mp3cut.net)_(2)_1769741693434.mp3";
import loseLivesSoundSrc from "@assets/Gravando_2026-01-30_000304_(mp3cut.net)_1769742249765.mp3";
import lifeHitSoundSrc from "@assets/attack8_1776809156813.wav";
import gameOverImgSrc from "@assets/4cf09a9185f2fb1270fb92814f1955e0_1776715574478.png";
import deathSoundSrc from "@assets/death_1776715580523.wav";
import gasolineCollectSoundSrc from "@assets/Cobuss_nao_choram_(mp3cut.net)_(2)_1769742978253.mp3";
import guitarCollectSoundSrc from "@assets/sample-de-guitarra_(mp3cut.net)_1769744040195.mp3";
import bassCollectSoundSrc from "@assets/MEME_DO_XANDÃO,_fala_baixo_que_eu_nn_sou_surdo_(mp3cut.net)_1769817965647.mp3";
import bassTextImgSrc from "@assets/39b15ca11dfe59b2a191ad45fdee6286_1769654521725.png";
import lostLivesTextImgSrc from "@assets/6ab3781580ab3532b45335b82277027d_1769654517264.png";
import guitarTextImgSrc from "@assets/guitar-text.png";
import bassImgSrc from "@assets/content-removebg-preview_(8)_1769607186563.png";
import canoSujoImgSrc from "@assets/cano-sujo.png";
import energeticoImgSrc from "@assets/energetico.png";
import numero6ImgSrc from "@assets/numero-6.png";
import repolhoFilhoTextImgSrc from "@assets/repolho-filho.png";
import tenisBurronesImgSrc from "@assets/tenis-burrones.png";
import combustivelImgSrc from "@assets/combustivel.png";
import guardaChuvaImgSrc from "@assets/guarda-chuva.png";
import baixoImgSrc from "@assets/baixo.png";
import guitarraImgSrc from "@assets/guitarra.png";
import noteImgSrc from "@assets/R__1_-removebg-preview_(2)_1769607222569.png";
import guitarImgSrc from "@assets/content-removebg-preview_(9)_1769607227906.png";
import burronesShoeImgSrc from "@/assets/burrones_shoe.png";
import fireBulletImgSrc from "@/assets/fire_bullet.webp";
import gasolineCanImgSrc from "@/assets/gasoline_can.png";
import repolhoFilhoImgSrc from "@/assets/repolho_filho.png";
import number6BoostImgSrc from "@/assets/number_6_boost.png";
import donkeyCarImgSrc from "/assets/donkey_car.png";
import beachEnemyImgSrc from "@assets/c3a9faeb-8d47-467b-bfd5-3aab59b270da-removebg-preview_1769194125233.png";
import hildegardBgImgSrc from "@assets/308e87ec-6f5a-4a33-afef-445439fdf417_1769195511767.png";
import hildegardEnemyImgSrc from "@assets/f92ef775-64bb-46dc-8521-657c3a1deacf-removebg-preview_1769195519564.png";
import fireExplosionImgSrc from "@assets/R-removebg-preview_(1)_1769535962540.png";
import paperPlaneImgSrc from "@assets/OIP__5_-removebg-preview_1769536700066.png";
import slimePlaneImgSrc from "@assets/074c04e3-9de0-47d3-a6c1-f28af319ad2a-removebg-preview_(1)_1769536708782.png";
import esticaVeiaCharImgSrc from "@assets/content-removebg-preview_(12)_1769562768749.png";
import esticaVeiaEnemyNightImgSrc from "@assets/content-removebg-preview_(17)_1776976780416.png";
import esticaVeiaCharNightImgSrc from "@assets/content-removebg-preview_(19)_1776977604732.png";
import umbrellaImgSrc from "@assets/content-removebg-preview_(11)_1769563377396.png";
import lucaoCubeImgSrc from "@assets/content-removebg-preview_(15)_1769563604347.png";
import bossLoading1 from "@assets/Captura_de_tela_2026-04-25_111120_1777129955973.png";
import bossLoading2 from "@assets/Captura_de_tela_2026-04-25_111020_1777129955976.png";
import bossLoading3 from "@assets/Captura_de_tela_2026-04-25_110850_1777129955977.png";
import bossLoading4 from "@assets/Captura_de_tela_2026-04-25_110720_1777129955977.png";
import bossLoading5 from "@assets/Captura_de_tela_2026-04-25_110257_1777129955977.png";
import bossLoading6 from "@assets/Captura_de_tela_2026-04-25_110119_1777129955978.png";
import bossLoading7 from "@assets/Captura_de_tela_2026-04-25_105942_1777129955978.png";
import bossLoading8 from "@assets/Captura_de_tela_2026-04-25_105723_1777129955979.png";
import bossLoading9 from "@assets/Captura_de_tela_2026-04-25_105632_1777129955980.png";
import bossLoading10 from "@assets/Captura_de_tela_2026-04-25_105346_1777129955980.png";
import bossLoading11 from "@assets/Captura_de_tela_2026-04-25_105142_1777129969443.png";
const bossLoadingImages = [bossLoading1, bossLoading2, bossLoading3, bossLoading4, bossLoading5, bossLoading6, bossLoading7, bossLoading8, bossLoading9, bossLoading10, bossLoading11];
import bossCutsceneVideoSrc from "@assets/0421(1)_1777130421793.mp4";
import bossCutsceneMusicSrc from "@assets/Burrones_emo-_2_-_2__1777131138342.mp3";

type GameState = 'INTRO' | 'MENU' | 'MAP' | 'PLAYING' | 'PAUSED' | 'GAMEOVER' | 'BOSS_FIGHT' | 'BOSS_LOADING' | 'BOSS_CUTSCENE' | 'BOSS_EXIT_LOADING';
type Level = 'PARA' | 'PARAIBA' | 'HILDEGARD' | 'ESTICA_VEIA' | 'CASA_DO_GRILO';

const LEVEL_ORDER: Level[] = ['PARA', 'PARAIBA', 'HILDEGARD', 'ESTICA_VEIA', 'CASA_DO_GRILO'];

interface DonkeyAnimation {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  direction: number;
  active: boolean;
  lastSpawnTime: number;
  isNight?: boolean;
}

interface VisualExplosion {
  x: number;
  y: number;
  width: number;
  height: number;
  startTime: number;
  duration: number;
  active: boolean;
}

interface GameEntity {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  active: boolean;
  direction?: number; // 1 for right, -1 for left
  type?: 'NORMAL' | 'BLUE' | 'RED' | 'PURPLE' | 'EXPLOSION_ITEM' | 'EXPLOSION_ITEM_CHILD' | 'SANDWICH_ITEM' | 'ENERGY_ITEM' | 'PET_ITEM' | 'PET_BULLET' | 'NUMBER_6_ITEM' | 'BURRONES_SHOE' | 'GASOLINE_CAN' | 'REPOLHO_FILHO' | 'REPOLHO_HOMING' | 'FIRE_BULLET' | 'PAPER_PLANE' | 'SLIME_PLANE' | 'UMBRELLA_ITEM' | 'RAIN_DROP' | 'BASS_ITEM' | 'BASS_BULLET' | 'GUITAR_ITEM' | 'GUITAR_BULLET' | 'LUCAO_CUBE' | 'TROLL_ITEM' | 'ENEMY_BULLET';
  vx?: number;
  vy?: number;
  zigzagOffset?: number;
  rotation?: number;
  target?: GameEntity;
  duration?: number;
  killCount?: number;
  isNight?: boolean;
  lastShot?: number;
  canShoot?: boolean;
}

// Smooth audio fader: cancels any in-flight fade for the same element and
// linearly interpolates volume from current to target over durationMs, then
// invokes onDone (e.g. to pause the audio when faded to 0).
const audioFadeIds = new WeakMap<HTMLAudioElement, number>();
function fadeAudio(audio: HTMLAudioElement | null | undefined, to: number, durationMs: number, onDone?: () => void) {
  if (!audio) return;
  const prev = audioFadeIds.get(audio);
  if (prev !== undefined) { window.clearInterval(prev); audioFadeIds.delete(audio); }
  const from = audio.volume;
  const target = Math.max(0, Math.min(1, to));
  if (durationMs <= 0 || from === target) { audio.volume = target; onDone?.(); return; }
  const STEP = 50;
  const steps = Math.max(1, Math.round(durationMs / STEP));
  let i = 0;
  const id = window.setInterval(() => {
    i++;
    const t = Math.min(1, i / steps);
    audio.volume = Math.max(0, Math.min(1, from + (target - from) * t));
    if (t >= 1) {
      window.clearInterval(id);
      audioFadeIds.delete(audio);
      onDone?.();
    }
  }, STEP);
  audioFadeIds.set(audio, id);
}

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>('INTRO');
  const [bossLoadingImg, setBossLoadingImg] = useState<string>('');
  const [showGoalScreen, setShowGoalScreen] = useState(false);
  const [goalPoints, setGoalPoints] = useState(0);
  const [unlockedLevels, setUnlockedLevels] = useState<Level[]>(LEVEL_ORDER);
  const [completedLevels, setCompletedLevels] = useState<Level[]>([]);
  const [showGoalReached, setShowGoalReached] = useState(false);
  const goalReachedRef = useRef(false);
  const [fadeOpacity, setFadeOpacity] = useState(0);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const welcomeMusicRef = useRef<HTMLAudioElement>(null);
  const [showIntroMedia, setShowIntroMedia] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [audioLoaded, setAudioLoaded] = useState(false);
  const [currentLevel, setCurrentLevel] = useState<Level>('PARA');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(5);
  const [scale, setScale] = useState(1);
  const gameWidth = 1920;
  const gameHeight = 1080;
  const [powerUpActive, setPowerUpActive] = useState(false);
  const [explosionActive, setExplosionActive] = useState(false);
  const [energyActive, setEnergyActive] = useState(false);
  const [number6Active, setNumber6Active] = useState(false);
  const { mutate: submitScore, isPending: isSubmitting } = useSubmitScore();
  const { toast } = useToast();
    const burronesShoeRef = useRef<HTMLImageElement>(new Image());
    const gasolineCanRef = useRef<HTMLImageElement>(new Image());
    const repolhoFilhoRef = useRef<HTMLImageElement>(new Image());
    const fireBulletRef = useRef<HTMLImageElement>(new Image());
    const fireExplosionRef = useRef<HTMLImageElement>(new Image());
    const paperPlaneRef = useRef<HTMLImageElement>(new Image());
    const slimePlaneRef = useRef<HTMLImageElement>(new Image());
    const visualExplosions = useRef<VisualExplosion[]>([]);
    const paperPlanes = useRef<GameEntity[]>([]);
    const lastPlaneSpawnTime = useRef<number>(0);
    const musicalNotes = useRef<GameEntity[]>([]);
    const lastNoteSpawnTime = useRef<number>(0);
    const [playerSlowed, setPlayerSlowed] = useState(false);
    const playerSlowedRef = useRef(false);
    const slowTimer = useRef<NodeJS.Timeout | null>(null);
    const [burronesActive, setBurronesActive] = useState(false);
    const [gasolineActive, setGasolineActive] = useState(false);
    const [repolhoActive, setRepolhoActive] = useState(false);
    const [umbrellaActive, setUmbrellaActive] = useState(false);
    const [bassShotsRemaining, setBassShotsRemaining] = useState(0);
    const [guitarActive, setGuitarActive] = useState(false);
    const [lucaoSpeedMultiplier, setLucaoSpeedMultiplier] = useState(1);
    const [lucaoScoreMultiplier, setLucaoScoreMultiplier] = useState(1);
    const [lucaoEnemyScale, setLucaoEnemyScale] = useState(1);
    const [trollActive, setTrollActive] = useState(false);
    const trollActiveRef = useRef(false);
    const [showBreadText, setShowBreadText] = useState(false);
    const [showCanoText, setShowCanoText] = useState(false);
    const [showEnergyText, setShowEnergyText] = useState(false);
    const [showNumber6Text, setShowNumber6Text] = useState(false);
    const [showRepolhoText, setShowRepolhoText] = useState(false);
    const [showTenisText, setShowTenisText] = useState(false);
    const [showFuelText, setShowFuelText] = useState(false);
    const [showUmbrellaText, setShowUmbrellaText] = useState(false);
    const [showBassText, setShowBassText] = useState(false);
    const [showGuitarText, setShowGuitarText] = useState(false);
    const [showLostLivesText, setShowLostLivesText] = useState(false);

    const [showMenuSettings, setShowMenuSettings] = useState(false);
    const [showMenuAchievements, setShowMenuAchievements] = useState(false);
    const [showMenuCredits, setShowMenuCredits] = useState(false);
    const [showMenuLeaderboard, setShowMenuLeaderboard] = useState(false);
    const [musicMuted, setMusicMuted] = useState(() => localStorage.getItem('musicMuted') === 'true');
    const [sfxMuted, setSfxMuted] = useState(() => localStorage.getItem('sfxMuted') === 'true');
    const sfxMutedRef = useRef(localStorage.getItem('sfxMuted') === 'true');
    const [highScores] = useState<{level: string; score: number}[]>(() => {
      try {
        return JSON.parse(localStorage.getItem('highScores') || '[]');
      } catch { return []; }
    });

    const showBreadTextRef = useRef(false);
    const showCanoTextRef = useRef(false);
    const showEnergyTextRef = useRef(false);
    const showNumber6TextRef = useRef(false);
    const showRepolhoTextRef = useRef(false);
    const showTenisTextRef = useRef(false);
    const showFuelTextRef = useRef(false);
    const showUmbrellaTextRef = useRef(false);
    const showBassTextRef = useRef(false);
    const showGuitarTextRef = useRef(false);
    const showLostLivesTextRef = useRef(false);

    const breadTextTimer = useRef<NodeJS.Timeout | null>(null);
    const canoTextTimer = useRef<NodeJS.Timeout | null>(null);
    const energyTextTimer = useRef<NodeJS.Timeout | null>(null);
    const number6TextTimer = useRef<NodeJS.Timeout | null>(null);
    const repolhoTextTimer = useRef<NodeJS.Timeout | null>(null);
    const tenisTextTimer = useRef<NodeJS.Timeout | null>(null);
    const fuelTextTimer = useRef<NodeJS.Timeout | null>(null);
    const umbrellaTextTimer = useRef<NodeJS.Timeout | null>(null);
    const bassTextTimer = useRef<NodeJS.Timeout | null>(null);
    const guitarTextTimer = useRef<NodeJS.Timeout | null>(null);
    const lostLivesTextTimer = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => { showBreadTextRef.current = showBreadText; }, [showBreadText]);
    useEffect(() => { showCanoTextRef.current = showCanoText; }, [showCanoText]);
    useEffect(() => { showEnergyTextRef.current = showEnergyText; }, [showEnergyText]);
    useEffect(() => { showNumber6TextRef.current = showNumber6Text; }, [showNumber6Text]);
    useEffect(() => { showRepolhoTextRef.current = showRepolhoText; }, [showRepolhoText]);
    useEffect(() => { showTenisTextRef.current = showTenisText; }, [showTenisText]);
    useEffect(() => { showFuelTextRef.current = showFuelText; }, [showFuelText]);
    useEffect(() => { showUmbrellaTextRef.current = showUmbrellaText; }, [showUmbrellaText]);
    useEffect(() => { showBassTextRef.current = showBassText; }, [showBassText]);
    useEffect(() => { showGuitarTextRef.current = showGuitarText; }, [showGuitarText]);
    useEffect(() => { showLostLivesTextRef.current = showLostLivesText; }, [showLostLivesText]);

    useEffect(() => {
      trollActiveRef.current = trollActive;
    }, [trollActive]);

  useEffect(() => {
    burronesActiveRef.current = burronesActive;
  }, [burronesActive]);

  useEffect(() => {
    gasolineActiveRef.current = gasolineActive;
  }, [gasolineActive]);

  // Check if goal is reached
  useEffect(() => {
    // Progression system removed: Level completion logic disabled
    /*
    if (gameState === 'PLAYING' && score >= goalPoints && goalPoints > 0 && !goalReachedRef.current) {
      goalReachedRef.current = true;
      setShowGoalReached(true);
      setGameState('PAUSED');
    }
    */
  }, [score, goalPoints, gameState]);

  // Boss cutscene background music with fade in/out, starting at 5s of the track
  useEffect(() => {
    if (!bossCutsceneMusicRef.current) {
      bossCutsceneMusicRef.current = new Audio(bossCutsceneMusicSrc);
      bossCutsceneMusicRef.current.preload = 'auto';
    }
    const audio = bossCutsceneMusicRef.current;
    const TARGET_VOLUME = 0.07;
    const FADE_STEP_MS = 50;

    const clearFade = () => {
      if (bossCutsceneFadeRef.current !== null) {
        window.clearInterval(bossCutsceneFadeRef.current);
        bossCutsceneFadeRef.current = null;
      }
    };

    const fadeTo = (target: number, durationMs: number, onDone?: () => void) => {
      clearFade();
      const start = audio.volume;
      const steps = Math.max(1, Math.round(durationMs / FADE_STEP_MS));
      let i = 0;
      bossCutsceneFadeRef.current = window.setInterval(() => {
        i++;
        const t = Math.min(1, i / steps);
        audio.volume = Math.max(0, Math.min(1, start + (target - start) * t));
        if (t >= 1) {
          clearFade();
          onDone?.();
        }
      }, FADE_STEP_MS);
    };

    if (gameState === 'BOSS_CUTSCENE') {
      try {
        audio.currentTime = 5;
        audio.volume = 0;
        const playPromise = audio.play();
        if (playPromise) playPromise.catch(() => {});
        fadeTo(TARGET_VOLUME, 4000);
      } catch {}
    } else {
      if (!audio.paused) {
        fadeTo(0, 800, () => {
          try { audio.pause(); audio.currentTime = 0; } catch {}
        });
      }
    }

    return () => {
      // no-op; cleanup happens on next state change
    };
  }, [gameState]);

  useEffect(() => {
    repolhoActiveRef.current = repolhoActive;
  }, [repolhoActive]);

  useEffect(() => {
    umbrellaActiveRef.current = umbrellaActive;
  }, [umbrellaActive]);

  useEffect(() => {
    bassShotsRemainingRef.current = bassShotsRemaining;
  }, [bassShotsRemaining]);

  useEffect(() => {
    guitarActiveRef.current = guitarActive;
  }, [guitarActive]);

  useEffect(() => {
    playerSlowedRef.current = playerSlowed;
  }, [playerSlowed]);
    const burronesTimer = useRef<NodeJS.Timeout | null>(null);
    const gasolineTimer = useRef<NodeJS.Timeout | null>(null);
    const repolhoTimer = useRef<NodeJS.Timeout | null>(null);
    const umbrellaTimer = useRef<NodeJS.Timeout | null>(null);
    const lucaoTimer = useRef<NodeJS.Timeout | null>(null);
    const guitarTimer = useRef<NodeJS.Timeout | null>(null);
    const bassShotsRemainingRef = useRef(0);
    const guitarActiveRef = useRef(false);
    const burronesActiveRef = useRef(false);
    const gasolineActiveRef = useRef(false);
    const repolhoActiveRef = useRef(false);
    const umbrellaActiveRef = useRef(false);
    const rainDrops = useRef<GameEntity[]>([]);
    const lastRainDropTime = useRef<number>(0);
  const paraParticles = useRef<Array<{x:number;y:number;vx:number;vy:number;size:number;rotation:number;rotSpeed:number;alpha:number;type:'leaf'|'firefly';color:string;life:number;maxLife:number}>>([]);
  const lastParaParticleSpawn = useRef<number>(0);
  const paraibaParticles = useRef<Array<{x:number;y:number;vx:number;vy:number;type:'seagull'|'sparkle';size:number;alpha:number;life:number;maxLife:number;wingPhase:number}>>([]);
  const lastParaibaParticleSpawn = useRef<number>(0);
  const hildegardParticles = useRef<Array<{x:number;y:number;vx:number;vy:number;type:'note'|'confetti'|'chalk'|'paperball';size:number;alpha:number;life:number;maxLife:number;rotation:number;rotSpeed:number;color:string;symbol:string}>>([]);
  const lastHildegardParticleSpawn = useRef<number>(0);
  const esticaVeiaParticles = useRef<Array<{x:number;y:number;vx:number;vy:number;type:'dust'|'perfume'|'pill';size:number;alpha:number;life:number;maxLife:number;rotation:number;rotSpeed:number;color:string}>>([]);
  const lastEsticaVeiaParticleSpawn = useRef<number>(0);
  const griloParticles = useRef<Array<{x:number;y:number;vx:number;vy:number;type:'note'|'wave'|'spark';size:number;alpha:number;life:number;maxLife:number;color:string;phase:number;symbol:string}>>([]);
  const lastGriloParticleSpawn = useRef<number>(0);
  const paperBallRef = useRef<HTMLImageElement>(new Image());
  const lastTrollSpawnTime = useRef<number>(0);
  const lastPopupSpawnTime = useRef<number>(0);
  const trollSoundRef = useRef<HTMLAudioElement | null>(null);
  const assetsLoaded = useRef(false);
  const trollPopups = useRef<any[]>([]);

  const bgRef = useRef<HTMLImageElement>(new Image());
  const paraNightBgRef = useRef<HTMLImageElement>(new Image());
  const paraStartTimeRef = useRef<number>(0);
  const esticaVeiaNightBgRef = useRef<HTMLImageElement>(new Image());
  const esticaVeiaStartTimeRef = useRef<number>(0);
  const esticaVeiaIsNightRef = useRef<boolean>(false);
  const esticaVeiaEnemyNightRef = useRef<HTMLImageElement>(new Image());
  const esticaVeiaCharNightRef = useRef<HTMLImageElement>(new Image());
  const repolhoFishImgRef = useRef<HTMLImageElement>(new Image());
  const repolhoActivatedAtRef = useRef<number>(0);
  const repolhoCooldownUntilRef = useRef<number>(0);
  const lastRepolhoShotRef = useRef<number>(0);
  const repolhoEndsAtRef = useRef<number>(0);
  const repolhoRemainingMsRef = useRef<number>(0);
  const playerRef = useRef<HTMLImageElement>(new Image());
  const enemyRef = useRef<HTMLImageElement>(new Image());
  const itemRef = useRef<HTMLImageElement>(new Image());
  const explosionItemRef = useRef<HTMLImageElement>(new Image());
  const energyItemRef = useRef<HTMLImageElement>(new Image());
  const petItemRef = useRef<HTMLImageElement>(new Image());
  const number6BoostRef = useRef<HTMLImageElement>(new Image());
  const donkeyCarRef = useRef<HTMLImageElement>(new Image());
  const mapRef = useRef<HTMLImageElement>(new Image());
  const beachBgRef = useRef<HTMLImageElement>(new Image());
  const beachEnemyRef = useRef<HTMLImageElement>(new Image());
  const hildegardBgRef = useRef<HTMLImageElement>(new Image());
  const hildegardEnemyRef = useRef<HTMLImageElement>(new Image());
  const griloBgRef = useRef<HTMLImageElement>(new Image());
  const griloNormalRef = useRef<HTMLImageElement>(new Image());
  const griloYellowRef = useRef<HTMLImageElement>(new Image());
  const griloBlueRef = useRef<HTMLImageElement>(new Image());
  const griloRedRef = useRef<HTMLImageElement>(new Image());
  const esticaVeiaBgRef = useRef<HTMLImageElement>(new Image());
  const esticaVeiaEnemyRef = useRef<HTMLImageElement>(new Image());
  const menuBgRef = useRef<HTMLImageElement>(new Image());
  const playBtnRef = useRef<HTMLImageElement>(new Image());
  const titleRef = useRef<HTMLImageElement>(new Image());
  const borderRef = useRef<HTMLImageElement>(new Image());
  const lucaoCubeImgRef = useRef<HTMLImageElement>(new Image());
  const trollItemRef = useRef<HTMLImageElement>(new Image());
  const popupRefs = useRef<HTMLImageElement[]>([]);

  // Gradient cache (invalidated on canvas resize) — avoids per-frame allocations
  const gradientCache = useRef<{ w: number; h: number; map: Map<string, CanvasGradient> }>({ w: 0, h: 0, map: new Map() });

  // Game Loop Refs
  const requestRef = useRef<number>();
  const lastSpawnTime = useRef<number>(0);
  const gameStartTime = useRef<number>(0);
  const prevGameStateRef = useRef<GameState>('INTRO');
  const playerState = useRef<GameEntity>({ x: 0, y: 0, width: 210, height: 210, speed: 12, active: true });
  const bullets = useRef<GameEntity[]>([]);
  const enemies = useRef<GameEntity[]>([]);
  const items = useRef<GameEntity[]>([]);
  const keys = useRef<Set<string>>(new Set());
  const powerUpTimer = useRef<NodeJS.Timeout | null>(null);
  const explosionTimer = useRef<NodeJS.Timeout | null>(null);
  const energyTimer = useRef<NodeJS.Timeout | null>(null);
  const number6Timer = useRef<NodeJS.Timeout | null>(null);
  const lastPetShootTime = useRef<number>(0);
  const powerUpActiveRef = useRef(false);
  const explosionActiveRef = useRef(false);
  const energyActiveRef = useRef(false);
  const petActiveRef = useRef(false);
  const number6ActiveRef = useRef(false);
  const donkeyAnim = useRef<DonkeyAnimation>({
    x: 0,
    y: 0,
    width: 450,
    height: 300,
    speed: 5,
    direction: 1,
    active: false,
    lastSpawnTime: 0
  });
  const esticaVeiaAnim = useRef<DonkeyAnimation>({
    x: 0,
    y: 0,
    width: 500,
    height: 400,
    speed: 4,
    direction: 1,
    active: false,
    lastSpawnTime: 0
  });
  const esticaVeiaCharRef = useRef<HTMLImageElement>(new Image());
  const breadTextImgRef = useRef<HTMLImageElement>(new Image());
  const canoTextImgRef = useRef<HTMLImageElement>(new Image());
  const energyTextImgRef = useRef<HTMLImageElement>(new Image());
  const number6TextImgRef = useRef<HTMLImageElement>(new Image());
  const repolhoTextImgRef = useRef<HTMLImageElement>(new Image());
  const tenisTextImgRef = useRef<HTMLImageElement>(new Image());
  const fuelTextImgRef = useRef<HTMLImageElement>(new Image());
  const umbrellaTextImgRef = useRef<HTMLImageElement>(new Image());
  const bassTextImgRef = useRef<HTMLImageElement>(new Image());
  const guitarTextImgRef = useRef<HTMLImageElement>(new Image());
  const lostLivesTextImgRef = useRef<HTMLImageElement>(new Image());
  const umbrellaItemRef = useRef<HTMLImageElement>(new Image());
  const bassItemRef = useRef<HTMLImageElement>(new Image());
  const guitarItemRef = useRef<HTMLImageElement>(new Image());
  const noteBulletRef = useRef<HTMLImageElement>(new Image());
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bossCutsceneMusicRef = useRef<HTMLAudioElement | null>(null);
  const bossCutsceneFadeRef = useRef<number | null>(null);
  const bossCutsceneVideoCtxRef = useRef<AudioContext | null>(null);
  const shootSound = useRef<HTMLAudioElement | null>(null);
  const hitSound = useRef<HTMLAudioElement | null>(null);
  const powerupSound = useRef<HTMLAudioElement | null>(null);
  const gameoverSound = useRef<HTMLAudioElement | null>(null);
  const lastShootTime = useRef<number>(0);
  const fuelBoostSound = useRef<HTMLAudioElement | null>(null);
  const fuelExplosionSound = useRef<HTMLAudioElement | null>(null);
  const repolhoCollectSound = useRef<HTMLAudioElement | null>(null);
  const repolhoMusic = useRef<HTMLAudioElement | null>(null);
  const shoeCollectSound = useRef<HTMLAudioElement | null>(null);
  const gameOverPouSound = useRef<HTMLAudioElement | null>(null);
  const guitarShotSound = useRef<HTMLAudioElement | null>(null);
  const bassShotSound = useRef<HTMLAudioElement | null>(null);
  const laserShotSound = useRef<HTMLAudioElement | null>(null);
  const defaultShotSound = useRef<HTMLAudioElement | null>(null);
  const canoSound = useRef<HTMLAudioElement | null>(null);
  const energyCollectSound = useRef<HTMLAudioElement | null>(null);
  const breadCollectSound = useRef<HTMLAudioElement | null>(null);
  const number6CollectSound = useRef<HTMLAudioElement | null>(null);
  const umbrellaCollectSound = useRef<HTMLAudioElement | null>(null);
  const loseLivesSound = useRef<HTMLAudioElement | null>(null);
  const lifeHitSound = useRef<HTMLAudioElement | null>(null);
  const deathSound = useRef<HTMLAudioElement | null>(null);
  const gasolineCollectSound = useRef<HTMLAudioElement | null>(null);
  const guitarCollectSound = useRef<HTMLAudioElement | null>(null);
  const bassCollectSound = useRef<HTMLAudioElement | null>(null);
  const powerupCollectSound = useRef<HTMLAudioElement | null>(null);
  const guitarShootSound = useRef<HTMLAudioElement | null>(null);
  const gasolineExplosionSound = useRef<HTMLAudioElement | null>(null);
  const gasolineShootSound = useRef<HTMLAudioElement | null>(null);
  const burronesCollectSound = useRef<HTMLAudioElement | null>(null);
  const bassShootSound = useRef<HTMLAudioElement | null>(null);
  const buttonClickSound = useRef<HTMLAudioElement | null>(null);
  const gameoverPouSound = useRef<HTMLAudioElement | null>(null);

  // Sync ref with state for the event listener closure
  useEffect(() => {
    powerUpActiveRef.current = powerUpActive;
  }, [powerUpActive]);

  useEffect(() => {
    explosionActiveRef.current = explosionActive;
  }, [explosionActive]);

  useEffect(() => {
    energyActiveRef.current = energyActive;
  }, [energyActive]);

  useEffect(() => {
    number6ActiveRef.current = number6Active;
  }, [number6Active]);

  // Load assets on mount
  useEffect(() => {
    shootSound.current = new Audio("/assets/shoot.mp3");
    hitSound.current = new Audio("/assets/hit.mp3");
    powerupSound.current = new Audio("/assets/powerup.mp3");
    gameoverSound.current = new Audio("/assets/gameover.mp3");

    // Preload sounds
    [shootSound.current, hitSound.current, powerupSound.current, gameoverSound.current].forEach(audio => {
      if (audio) {
        audio.load();
        audio.volume = 0.4;
      }
    });

    trollSoundRef.current = new Audio(trollSoundSrc);
    trollSoundRef.current.load();
    trollSoundRef.current.volume = 0.5;

    fuelBoostSound.current = new Audio(fuelBoostSoundSrc);
    fuelBoostSound.current.load();
    fuelBoostSound.current.volume = 0.5;

    fuelExplosionSound.current = new Audio(fuelExplosionSoundSrc);
    fuelExplosionSound.current.load();
    fuelExplosionSound.current.volume = 0.5;

    repolhoCollectSound.current = new Audio(repolhoCollectSoundSrc);
    repolhoCollectSound.current.load();
    repolhoCollectSound.current.volume = 0.5;

    repolhoMusic.current = new Audio(repolhoMusicSrc);
    repolhoMusic.current.load();
    repolhoMusic.current.volume = 1.0;

    shoeCollectSound.current = new Audio(shoeCollectSoundSrc);
    shoeCollectSound.current.load();
    shoeCollectSound.current.volume = 0.8;

    gameOverPouSound.current = new Audio(gameOverPouSoundSrc);
    gameOverPouSound.current.load();
    gameOverPouSound.current.volume = 0.6;

    guitarShotSound.current = new Audio(guitarShotSoundSrc);
    guitarShotSound.current.load();
    guitarShotSound.current.volume = 0.6;

    bassShotSound.current = new Audio(bassShotSoundSrc);
    bassShotSound.current.load();
    bassShotSound.current.volume = 1.0;

    laserShotSound.current = new Audio(laserShotSoundSrc);
    laserShotSound.current.load();
    laserShotSound.current.volume = 0.6;

    defaultShotSound.current = new Audio(defaultShotSoundSrc);
    defaultShotSound.current.load();
    defaultShotSound.current.volume = 0.3;

    canoSound.current = new Audio(canoSoundSrc);
    canoSound.current.load();
    canoSound.current.volume = 0.6;

    energyCollectSound.current = new Audio(energyCollectSoundSrc);
    energyCollectSound.current.load();
    energyCollectSound.current.volume = 0.7;

    breadCollectSound.current = new Audio(breadCollectSoundSrc);
    breadCollectSound.current.load();
    breadCollectSound.current.volume = 0.7;

    number6CollectSound.current = new Audio(number6CollectSoundSrc);
    number6CollectSound.current.load();
    number6CollectSound.current.volume = 0.7;

    umbrellaCollectSound.current = new Audio(umbrellaCollectSoundSrc);
    umbrellaCollectSound.current.load();
    umbrellaCollectSound.current.volume = 1.0;

    loseLivesSound.current = new Audio(loseLivesSoundSrc);
    loseLivesSound.current.load();
    loseLivesSound.current.volume = 0.7;

    lifeHitSound.current = new Audio(lifeHitSoundSrc);
    lifeHitSound.current.load();
    lifeHitSound.current.volume = 1.0;

    deathSound.current = new Audio(deathSoundSrc);
    deathSound.current.load();
    deathSound.current.volume = 1.0;

    gasolineCollectSound.current = new Audio(gasolineCollectSoundSrc);
    gasolineCollectSound.current.load();
    gasolineCollectSound.current.volume = 0.7;

    guitarCollectSound.current = new Audio(guitarCollectSoundSrc);
    guitarCollectSound.current.load();
    guitarCollectSound.current.volume = 0.6;

    bassCollectSound.current = new Audio(bassCollectSoundSrc);
    bassCollectSound.current.load();
    bassCollectSound.current.volume = 1.0;
  }, []);

  const playSound = (sound: React.MutableRefObject<HTMLAudioElement | null>) => {
    if (sound.current && !sfxMutedRef.current) {
      try {
        sound.current.currentTime = 0;
        sound.current.play().catch(() => {});
      } catch {}
    }
  };

  // Sync sfxMuted state to ref (so playSound closure always reads latest)
  useEffect(() => {
    sfxMutedRef.current = sfxMuted;
  }, [sfxMuted]);

  // Apply musicMuted to the currently playing audio (game music + menu/map music)
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = musicMuted;
    }
    if (welcomeMusicRef.current) {
      welcomeMusicRef.current.muted = musicMuted;
    }
  }, [musicMuted]);

  useEffect(() => {
    const prev = prevGameStateRef.current;
    prevGameStateRef.current = gameState;

    // Resume from pause: keep audio playing and refresh spawn timers
    // so we don't get a burst of enemies/popups from accumulated wall-clock time.
    if (gameState === 'PLAYING' && prev === 'PAUSED') {
      const now = performance.now();
      lastSpawnTime.current = now;
      lastRainDropTime.current = now;
      lastTrollSpawnTime.current = now;
      lastPopupSpawnTime.current = now;
      if (donkeyAnim.current) donkeyAnim.current.lastSpawnTime = now;
      if (esticaVeiaAnim.current) esticaVeiaAnim.current.lastSpawnTime = now;
      return;
    }

    if (gameState === 'PLAYING') {
      gameStartTime.current = performance.now();
      // Fade out current music if any
      const old = audioRef.current;
      if (old) {
        fadeAudio(old, 0, 400, () => { try { old.pause(); } catch {} });
      }

      // Initialize new level music starting silent for fade-in
      let musicSrc = currentLevel === 'PARA' ? bgMusicSrc : beachMusicSrc;
      if (currentLevel === 'HILDEGARD') musicSrc = "/assets/hildegard_music.mp3";
      if (currentLevel === 'ESTICA_VEIA') musicSrc = "/assets/estica_veia_music.mpeg";
      if (currentLevel === 'CASA_DO_GRILO') musicSrc = griloMusicSrc;

      const next = new Audio(musicSrc);
      next.loop = true;
      next.volume = 0;
      next.muted = musicMuted;
      audioRef.current = next;
      next.play().then(() => fadeAudio(next, 0.4, 1200)).catch(err => console.log("Audio play failed:", err));
    } else if (gameState !== 'PAUSED') {
      // Fade out music when leaving gameplay (excluding pauses)
      const a = audioRef.current;
      if (a) fadeAudio(a, 0, 600, () => { try { a.pause(); } catch {} });
    }
  }, [gameState, currentLevel]);

  useEffect(() => {
    // Initialize image assets
    mapRef.current.src = mapImgSrc;
    beachBgRef.current.src = beachBgImgSrc;
    beachEnemyRef.current.src = beachEnemyImgSrc;
    hildegardBgRef.current.src = hildegardBgImgSrc;
    hildegardEnemyRef.current.src = hildegardEnemyImgSrc;
    number6BoostRef.current.src = number6BoostImgSrc;

    let loadedCount = 0;
    const totalAssets = 27 + 1 + 18 + 1 + 1 + 1 + 9 + 1 + 1 + 1 + 1 + 2; // added troll popups count properly + 1 for trollItemImgSrc + 1 for bread text + 9 more powerup texts + 1 for paperBall + 1 for paraNightBg + 1 for repolhoFishImg + 1 for esticaVeiaNightBg + 2 for estica veia night enemy/char

    const onLoad = () => {
      loadedCount++;
      if (loadedCount >= totalAssets) {
        assetsLoaded.current = true;
      }
    };

    burronesShoeRef.current.src = burronesShoeImgSrc;
    burronesShoeRef.current.onload = onLoad;
    gasolineCanRef.current.src = gasolineCanImgSrc;
    gasolineCanRef.current.onload = onLoad;
    repolhoFilhoRef.current.src = repolhoFilhoImgSrc;
    repolhoFilhoRef.current.onload = onLoad;
    fireBulletRef.current.src = fireBulletImgSrc;
    fireBulletRef.current.onload = onLoad;
    fireExplosionRef.current.src = fireExplosionImgSrc;
    fireExplosionRef.current.onload = onLoad;
    paperPlaneRef.current.src = paperPlaneImgSrc;
    paperPlaneRef.current.onload = onLoad;
    slimePlaneRef.current.src = slimePlaneImgSrc;
    slimePlaneRef.current.onload = onLoad;

    petItemRef.current.src = "/assets/pet_6.png";
    petItemRef.current.onload = onLoad;
    energyItemRef.current.src = "/assets/energy_drink.png";
    energyItemRef.current.onload = onLoad;

    griloBgRef.current.src = griloBgImgSrc;
    griloBgRef.current.onload = onLoad;
    griloNormalRef.current.src = griloNormalImgSrc;
    griloNormalRef.current.onload = onLoad;
    griloYellowRef.current.src = griloYellowImgSrc;
    griloYellowRef.current.onload = onLoad;
    griloBlueRef.current.src = griloBlueImgSrc;
    griloBlueRef.current.onload = onLoad;
    griloRedRef.current.src = griloRedImgSrc;
    griloRedRef.current.onload = onLoad;

    energyItemRef.current.src = "/assets/energy_drink.png";
    energyItemRef.current.onload = onLoad;

    petItemRef.current.src = "/assets/pet_6.png";
    petItemRef.current.onload = onLoad;

    number6BoostRef.current.onload = onLoad;

    bgRef.current.src = bgImgSrc;
    bgRef.current.onload = onLoad;

    paraNightBgRef.current.src = paraNightBgSrc;
    paraNightBgRef.current.onload = onLoad;
    esticaVeiaNightBgRef.current.src = esticaVeiaNightBgSrc;
    esticaVeiaNightBgRef.current.onload = onLoad;
    esticaVeiaEnemyNightRef.current.src = esticaVeiaEnemyNightImgSrc;
    esticaVeiaEnemyNightRef.current.onload = onLoad;
    esticaVeiaCharNightRef.current.src = esticaVeiaCharNightImgSrc;
    esticaVeiaCharNightRef.current.onload = onLoad;

    repolhoFishImgRef.current.src = repolhoFishImgSrc;
    repolhoFishImgRef.current.onload = onLoad;

    playerRef.current.src = playerImgSrc;
    playerRef.current.onload = onLoad;

    enemyRef.current.src = enemyImgSrc;
    enemyRef.current.onload = onLoad;

    itemRef.current.src = "/assets/sandwich_boost.png";
    itemRef.current.onload = onLoad;

    explosionItemRef.current.src = "/assets/pipe_boost.png";
    explosionItemRef.current.onload = onLoad;

    const energyItem = new Image();
    energyItem.src = "/assets/energy_drink.png";
    energyItem.onload = onLoad;

    const petItem = new Image();
    petItem.src = "/assets/pet_6.png";
    petItem.onload = onLoad;

    donkeyCarRef.current.src = donkeyCarImgSrc;
    donkeyCarRef.current.onload = onLoad;
    esticaVeiaCharRef.current.src = esticaVeiaCharImgSrc;
    esticaVeiaCharRef.current.onload = onLoad;
    umbrellaItemRef.current.src = umbrellaImgSrc;
    umbrellaItemRef.current.onload = onLoad;
    bassItemRef.current.src = bassImgSrc;
    bassItemRef.current.onload = onLoad;
    guitarItemRef.current.src = guitarImgSrc;
    guitarItemRef.current.onload = onLoad;
    noteBulletRef.current.src = noteImgSrc;
    noteBulletRef.current.onload = onLoad;

    menuBgRef.current.src = "/assets/menu_bg.png";
    menuBgRef.current.onload = onLoad;
    playBtnRef.current.src = "/assets/play_button.png";
    playBtnRef.current.onload = onLoad;
    titleRef.current.src = "/assets/game_title.png";
    titleRef.current.onload = onLoad;
    borderRef.current.src = "/assets/menu_border.png";
    borderRef.current.onload = onLoad;

    beachBgRef.current.onload = onLoad;
    beachEnemyRef.current.onload = onLoad;
    hildegardBgRef.current.onload = onLoad;
    hildegardEnemyRef.current.onload = onLoad;

    esticaVeiaBgRef.current.src = "/assets/estica_veia_bg.png";
    esticaVeiaBgRef.current.onload = onLoad;
    esticaVeiaEnemyRef.current.src = "/assets/estica_veia_enemy.png";
    esticaVeiaEnemyRef.current.onload = onLoad;

    mapRef.current.onload = onLoad;

    breadTextImgRef.current.src = breadTextImgSrc;
    breadTextImgRef.current.onload = onLoad;
    canoTextImgRef.current.src = canoTextImgSrc;
    canoTextImgRef.current.onload = onLoad;
    energyTextImgRef.current.src = energyTextImgSrc;
    energyTextImgRef.current.onload = onLoad;
    number6TextImgRef.current.src = number6TextImgSrc;
    number6TextImgRef.current.onload = onLoad;
    repolhoTextImgRef.current.src = repolhoTextImgSrc;
    repolhoTextImgRef.current.onload = onLoad;
    tenisTextImgRef.current.src = tenisTextImgSrc;
    tenisTextImgRef.current.onload = onLoad;
    fuelTextImgRef.current.src = fuelTextImgSrc;
    fuelTextImgRef.current.onload = onLoad;
    umbrellaTextImgRef.current.src = umbrellaTextImgSrc;
    umbrellaTextImgRef.current.onload = onLoad;
    bassTextImgRef.current.src = bassTextImgSrc;
    bassTextImgRef.current.onload = onLoad;
    guitarTextImgRef.current.src = guitarTextImgSrc;
    guitarTextImgRef.current.onload = onLoad;
    lostLivesTextImgRef.current.src = lostLivesTextImgSrc;
    lostLivesTextImgRef.current.onload = onLoad;

    lucaoCubeImgRef.current.src = lucaoCubeImgSrc;
    lucaoCubeImgRef.current.onload = onLoad;

    trollItemRef.current.src = trollItemImgSrc;
    trollItemRef.current.onload = onLoad;

    paperBallRef.current.src = paperBallImgSrc;
    paperBallRef.current.onload = onLoad;

    const popupSrcs = [
      popup1ImgSrc, popup2ImgSrc, popup3ImgSrc, popup4ImgSrc, popup5ImgSrc,
      popup6ImgSrc, popup7ImgSrc, popup8ImgSrc, popup9ImgSrc, popup10ImgSrc,
      popup11ImgSrc, popup12ImgSrc, popup13ImgSrc, popup14ImgSrc, popup15ImgSrc,
      popup16ImgSrc, popup17ImgSrc, popup18ImgSrc
    ];

    popupSrcs.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        popupRefs.current[i] = img;
        onLoad();
      };
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState === 'INTRO' && e.code === 'Enter') {
        console.log("Enter pressed in INTRO");
        setShowIntroMedia(true);
        // Force playback on user interaction
        const playMedia = () => {
          // Delay music by 0.7 seconds (0.3s earlier than 1s)
          setTimeout(() => {
            welcomeMusicRef.current?.play().catch(e => console.error("Audio play failed:", e));
          }, 700);
          introVideoRef.current?.play().catch(e => console.error("Video play failed:", e));
        };
        playMedia();
        return;
      }
      if (gameState === 'INTRO' && e.code === 'KeyS') {
        setGameState('MENU');
        return;
      }
      keys.current.add(e.code);
    };
    const handleKeyUp = (e: KeyboardEvent) => keys.current.delete(e.code);
    const handleShoot = (e: KeyboardEvent) => {
      if (e.code === 'KeyP' && (gameState === 'PLAYING' || gameState === 'PAUSED')) {
        setGameState(prev => prev === 'PLAYING' ? 'PAUSED' : 'PLAYING');
        return;
      }
      if (e.code === 'KeyE' && gameState === 'PLAYING') {
        const now = Date.now();
        const cooldown = energyActiveRef.current ? 0 : (number6ActiveRef.current ? 200 : 500);
        if (cooldown > 0 && now - lastShootTime.current < cooldown) return;
        lastShootTime.current = now;

        const p = playerState.current;
        const bulletX = p.x + p.width / 2 - 10;
        const bulletY = p.y;

        if (powerUpActiveRef.current) {
          playSound(laserShotSound);
          // Triple shot (Sandwich - Pink bullets)
          bullets.current.push(
            { x: bulletX, y: bulletY, width: 20, height: 40, speed: 10, vx: -3, vy: -10, active: true, type: 'SANDWICH_ITEM' }, // Left
            { x: bulletX, y: bulletY, width: 20, height: 40, speed: 10, vx: 0, vy: -10, active: true, type: 'SANDWICH_ITEM' },  // Straight
            { x: bulletX, y: bulletY, width: 20, height: 40, speed: 10, vx: 3, vy: -10, active: true, type: 'SANDWICH_ITEM' }   // Right
          );
        } else if (explosionActiveRef.current) {
          playSound(gasolineShootSound);
           // Explosion (Pipe - Brown bullets)
           bullets.current.push({
            x: bulletX,
            y: bulletY,
            width: 20,
            height: 40,
            speed: 10,
            vx: 0,
            vy: -10,
            active: true,
            type: 'EXPLOSION_ITEM'
          });
        } else if (energyActiveRef.current) {
          playSound(laserShotSound);
          // Sabor Energético (Light Blue, Zig-zag, Piercing, 5x size)
          bullets.current.push({
            x: bulletX,
            y: bulletY,
            width: 20,
            height: 40,
            speed: 20,
            vx: 0,
            vy: -20,
            active: true,
            type: 'ENERGY_ITEM',
            zigzagOffset: 0
          });
        } else if (number6ActiveRef.current) {
          playSound(laserShotSound);
          // Number 6 Boost (6 rapid bullets in random directions upwards)
          for (let i = 0; i < 6; i++) {
            // Random angle between -60 and 60 degrees (pointing upwards)
            const angle = (Math.random() - 0.5) * (Math.PI / 1.5) - Math.PI / 2;
            const speed = 18;
            bullets.current.push({
              x: bulletX,
              y: bulletY,
              width: 30,
              height: 30,
              speed: speed,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              active: true,
              type: 'NUMBER_6_ITEM',
              rotation: Math.random() * Math.PI * 2
            });
          }
        } else if (gasolineActiveRef.current) {
          playSound(fuelBoostSound);
          // Combústivel88 (Fire bullets - 3x bigger)
          bullets.current.push({
            x: bulletX - 75,
            y: bulletY,
            width: 150,
            height: 150,
            speed: 10,
            vx: 0,
            vy: -10,
            active: true,
            type: 'FIRE_BULLET'
          });
        } else if (bassShotsRemainingRef.current > 0) {
          if (laserShotSound.current) {
            laserShotSound.current.playbackRate = 1.0;
          }
          playSound(bassShotSound);
          // Bass power-up: 4 parallel piercing projectiles
          const spacing = 120; // Increased from 40 to 120 for more separation
          for (let i = 0; i < 4; i++) {
            bullets.current.push({
              x: bulletX - (1.5 * spacing) + (i * spacing),
              y: bulletY,
              width: 120, // 40 * 3
              height: 120, // 40 * 3
              speed: 12,
              vx: 0,
              vy: -12,
              active: true,
              type: 'BASS_BULLET'
            });
          }
          setBassShotsRemaining(prev => prev - 1);
        } else if (guitarActiveRef.current) {
          playSound(guitarShotSound);
          // Guitar power-up: bouncing projectile, sandwich-style but with note image
          bullets.current.push({
            x: bulletX,
            y: bulletY,
            width: 240, // 80 * 3
            height: 240, // 80 * 3
            speed: 10,
            vx: 10, // Added horizontal velocity for bounce
            vy: -10,
            active: true,
            type: 'GUITAR_BULLET',
            killCount: 0 // Disappears after 4 kills
          });
          setGuitarActive(false); // Only next shot
        } else if (umbrellaActiveRef.current) {
          playSound(defaultShotSound);
          // Umbrella active: can now shoot normal bullets, but no sound should play
          bullets.current.push({
            x: bulletX,
            y: bulletY,
            width: 20,
            height: 40,
            speed: 10,
            vx: 0,
            vy: -10,
            active: true,
            type: 'NORMAL'
          });
        } else {
          playSound(defaultShotSound);
          bullets.current.push({
            x: bulletX,
            y: bulletY,
            width: 20,
            height: 40,
            speed: 10,
            vx: 0,
            vy: -10,
            active: true,
            type: 'NORMAL'
          });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('keydown', handleShoot);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('keydown', handleShoot);
    };
  }, [gameState]);

  // Handle music play/pause
  useEffect(() => {
    if (gameState === 'INTRO') {
      // Intro handles its own music play on click/enter
    } else if (gameState === 'PLAYING') {
      const wm = welcomeMusicRef.current;
      if (wm && !wm.paused) fadeAudio(wm, 0, 500, () => { try { wm.pause(); } catch {} });
      // Resume Repolho timer + music if it was paused
      if (repolhoActiveRef.current && repolhoRemainingMsRef.current > 0) {
        repolhoEndsAtRef.current = Date.now() + repolhoRemainingMsRef.current;
        repolhoRemainingMsRef.current = 0;
        if (repolhoMusic.current) {
          try { repolhoMusic.current.play().catch(() => {}); } catch {}
        }
      } else {
        const a = audioRef.current;
        if (a) {
          try { a.play().then(() => fadeAudio(a, 0.4, 800)).catch(console.error); } catch {}
        }
      }
    } else if (gameState === 'PAUSED') {
      // Pause Repolho timer + music
      if (repolhoActiveRef.current && repolhoEndsAtRef.current > 0) {
        repolhoRemainingMsRef.current = Math.max(0, repolhoEndsAtRef.current - Date.now());
        repolhoEndsAtRef.current = 0;
      }
      if (repolhoMusic.current) {
        try { repolhoMusic.current.pause(); } catch {}
      }
      audioRef.current?.pause();
    } else if (gameState === 'MENU' || gameState === 'MAP') {
      const wm = welcomeMusicRef.current;
      if (wm && wm.paused && showIntroMedia) {
        wm.volume = 0;
        wm.play().then(() => fadeAudio(wm, 1, 1000)).catch(console.error);
      }
      const a = audioRef.current;
      if (a) fadeAudio(a, 0, 600, () => { try { a.pause(); } catch {} });
      if (repolhoMusic.current) {
        try { repolhoMusic.current.pause(); repolhoMusic.current.currentTime = 0; } catch {}
      }
      setRepolhoActive(false);
      repolhoEndsAtRef.current = 0;
      repolhoRemainingMsRef.current = 0;
    } else if (gameState === 'BOSS_FIGHT' || gameState === 'BOSS_LOADING' || gameState === 'BOSS_CUTSCENE' || gameState === 'BOSS_EXIT_LOADING') {
      const wm = welcomeMusicRef.current;
      if (wm && !wm.paused) fadeAudio(wm, 0, 600, () => { try { wm.pause(); } catch {} });
      const a = audioRef.current;
      if (a) fadeAudio(a, 0, 600, () => { try { a.pause(); } catch {} });
      if (repolhoMusic.current) {
        try { repolhoMusic.current.pause(); repolhoMusic.current.currentTime = 0; } catch {}
      }
      setRepolhoActive(false);
      repolhoEndsAtRef.current = 0;
      repolhoRemainingMsRef.current = 0;
    } else {
      audioRef.current?.pause();
      if (repolhoMusic.current) {
        try { repolhoMusic.current.pause(); repolhoMusic.current.currentTime = 0; } catch {}
      }
      setRepolhoActive(false);
      repolhoEndsAtRef.current = 0;
      repolhoRemainingMsRef.current = 0;
    }
  }, [gameState, showIntroMedia]);

  // Main Game Loop
  useEffect(() => {
    if (gameState !== 'PLAYING' && gameState !== 'PAUSED') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (gameState === 'PLAYING' && !requestRef.current) {
      // Initialize or reset if starting fresh
      if (score === 0 && lives === 5 && bullets.current.length === 0 && enemies.current.length === 0) {
        playerState.current.x = canvas.width / 2 - 105;
        playerState.current.y = canvas.height - 230;
        lastSpawnTime.current = performance.now();
      }
    }

    // Cached gradient helper — invalidates on canvas resize
    const cachedGradient = (key: string, factory: () => CanvasGradient): CanvasGradient => {
      const cache = gradientCache.current;
      if (cache.w !== canvas.width || cache.h !== canvas.height) {
        cache.w = canvas.width;
        cache.h = canvas.height;
        cache.map.clear();
      }
      let g = cache.map.get(key);
      if (!g) {
        g = factory();
        cache.map.set(key, g);
      }
      return g;
    };

    const loop = (timestamp: number) => {
      if (!ctx || !canvas) return;

      if (gameState === 'PAUSED') {
        const now = performance.now();
        lastSpawnTime.current = now;
        lastRainDropTime.current = now;
        lastTrollSpawnTime.current = now;
        lastPopupSpawnTime.current = now;
        if (donkeyAnim.current) donkeyAnim.current.lastSpawnTime = now;
        if (esticaVeiaAnim.current) esticaVeiaAnim.current.lastSpawnTime = now;
        requestRef.current = requestAnimationFrame(loop);
        return;
      }

      // Clear Screen
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Background
      if (assetsLoaded.current) {
        let bgImg = bgRef.current;
        if (currentLevel === 'PARAIBA') bgImg = beachBgRef.current;
        if (currentLevel === 'HILDEGARD') bgImg = hildegardBgRef.current;
        if (currentLevel === 'ESTICA_VEIA') bgImg = esticaVeiaBgRef.current;
        if (currentLevel === 'CASA_DO_GRILO') bgImg = griloBgRef.current;

        if (currentLevel === 'PARA') {
          if (paraStartTimeRef.current === 0) paraStartTimeRef.current = timestamp;
          const elapsed = timestamp - paraStartTimeRef.current;
          const minuteMs = 60000;
          const fadeMs = 5000;
          const minute = Math.floor(elapsed / minuteMs);
          const phase = elapsed % minuteMs;
          const isNight = minute % 2 === 1;
          const dayImg = bgRef.current;
          const nightImg = paraNightBgRef.current;
          const baseImg = isNight ? nightImg : dayImg;
          const otherImg = isNight ? dayImg : nightImg;
          ctx.drawImage(baseImg, 0, 0, canvas.width, canvas.height);
          if (phase < fadeMs) {
            const t = phase / fadeMs;
            ctx.save();
            ctx.globalAlpha = 1 - t;
            ctx.drawImage(otherImg, 0, 0, canvas.width, canvas.height);
            ctx.restore();
          }
        } else if (currentLevel === 'ESTICA_VEIA') {
          paraStartTimeRef.current = 0;
          if (esticaVeiaStartTimeRef.current === 0) esticaVeiaStartTimeRef.current = timestamp;
          const elapsed = timestamp - esticaVeiaStartTimeRef.current;
          const minuteMs = 60000;
          const fadeMs = 5000;
          const minute = Math.floor(elapsed / minuteMs);
          const phase = elapsed % minuteMs;
          const isNight = minute % 2 === 1;
          esticaVeiaIsNightRef.current = isNight;
          const dayImg = esticaVeiaBgRef.current;
          const nightImg = esticaVeiaNightBgRef.current;
          const baseImg = isNight ? nightImg : dayImg;
          const otherImg = isNight ? dayImg : nightImg;
          ctx.drawImage(baseImg, 0, 0, canvas.width, canvas.height);
          if (phase < fadeMs) {
            const t = phase / fadeMs;
            ctx.save();
            ctx.globalAlpha = 1 - t;
            ctx.drawImage(otherImg, 0, 0, canvas.width, canvas.height);
            ctx.restore();
          }
        } else {
          paraStartTimeRef.current = 0;
          esticaVeiaStartTimeRef.current = 0;
          ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);
        }

        // Draw Donkey in Paraíba (Background layer)
        if (currentLevel === 'PARAIBA') {
          const now = timestamp;
          if (!donkeyAnim.current.active && now - donkeyAnim.current.lastSpawnTime > 15000) {
            donkeyAnim.current.active = true;
            donkeyAnim.current.direction = Math.random() > 0.5 ? 1 : -1;
            donkeyAnim.current.x = donkeyAnim.current.direction === 1 ? -donkeyAnim.current.width : canvas.width;
            donkeyAnim.current.y = canvas.height - 400; // Position on sand
            donkeyAnim.current.lastSpawnTime = now;
          }

          if (donkeyAnim.current.active) {
            donkeyAnim.current.x += donkeyAnim.current.speed * donkeyAnim.current.direction;
            
            ctx.save();
            // Invert logic: Image is originally pointing left (donkey head is on left of car).
            // When direction is 1 (moving right), we need to flip it.
            // When direction is -1 (moving left), it is already pointing correctly.
            if (donkeyAnim.current.direction === 1) {
              ctx.translate(donkeyAnim.current.x + donkeyAnim.current.width, donkeyAnim.current.y);
              ctx.scale(-1, 1);
              ctx.drawImage(donkeyCarRef.current, 0, 0, donkeyAnim.current.width, donkeyAnim.current.height);
            } else {
              ctx.drawImage(donkeyCarRef.current, donkeyAnim.current.x, donkeyAnim.current.y, donkeyAnim.current.width, donkeyAnim.current.height);
            }
            ctx.restore();

            if ((donkeyAnim.current.direction === 1 && donkeyAnim.current.x > canvas.width) ||
                (donkeyAnim.current.direction === -1 && donkeyAnim.current.x + donkeyAnim.current.width < 0)) {
              donkeyAnim.current.active = false;
            }
          }
        }

        // Draw PARAIBA ambient effects (Beach atmosphere)
        if (currentLevel === 'PARAIBA') {
          const t = timestamp / 1000;

          // Spawn seagulls and sparkles
          if (timestamp - lastParaibaParticleSpawn.current > 2800) {
            lastParaibaParticleSpawn.current = timestamp;
            // Seagull
            if (Math.random() < 0.5) {
              const dir = Math.random() > 0.5 ? 1 : -1;
              paraibaParticles.current.push({
                x: dir === 1 ? -60 : canvas.width + 60,
                y: canvas.height * 0.05 + Math.random() * canvas.height * 0.3,
                vx: dir * (1.2 + Math.random() * 1.4),
                vy: (Math.random() - 0.5) * 0.3,
                type: 'seagull', size: 18 + Math.random() * 18,
                alpha: 0.45 + Math.random() * 0.2,
                life: 0, maxLife: 600,
                wingPhase: Math.random() * Math.PI * 2
              });
            }
            // Sand sparkles
            for (let s = 0; s < 12; s++) {
              paraibaParticles.current.push({
                x: Math.random() * canvas.width,
                y: canvas.height * 0.6 + Math.random() * canvas.height * 0.38,
                vx: 0, vy: 0,
                type: 'sparkle', size: 3 + Math.random() * 5,
                alpha: 0,
                life: 0, maxLife: 90 + Math.random() * 70,
                wingPhase: Math.random() * Math.PI * 2
              });
            }
          }

          // Update
          paraibaParticles.current.forEach(p => {
            p.x += p.vx; p.y += p.vy; p.life += 1;
            if (p.type === 'seagull') p.wingPhase += 0.08;
            if (p.type === 'sparkle') {
              const half = p.maxLife / 2;
              p.alpha = p.life < half ? p.life / half : (p.maxLife - p.life) / half;
            }
          });
          paraibaParticles.current = paraibaParticles.current.filter(p =>
            p.life < p.maxLife && p.x > -120 && p.x < canvas.width + 120
          );

          // Sun with halo
          const sunX = canvas.width * 0.5;
          const sunY = canvas.height * 0.1;
          const sunR = canvas.height * 0.055;
          // Outer atmospheric glow
          const atmosphereGrad = ctx.createRadialGradient(sunX, sunY, sunR, sunX, sunY, canvas.height * 0.55);
          atmosphereGrad.addColorStop(0, `rgba(255,230,100,${0.13 + Math.sin(t * 0.4) * 0.03})`);
          atmosphereGrad.addColorStop(0.4, 'rgba(255,200,60,0.05)');
          atmosphereGrad.addColorStop(1, 'rgba(255,160,0,0)');
          ctx.save(); ctx.fillStyle = atmosphereGrad; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.restore();
          // Halo ring
          const haloR = sunR * 2.6;
          const haloAlpha = 0.18 + Math.sin(t * 0.6) * 0.04;
          ctx.save();
          ctx.beginPath(); ctx.arc(sunX, sunY, haloR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,230,100,${haloAlpha})`;
          ctx.lineWidth = sunR * 0.35;
          ctx.stroke();
          ctx.restore();
          // Inner halo shimmer
          ctx.save();
          ctx.beginPath(); ctx.arc(sunX, sunY, haloR * 1.18, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,245,180,${haloAlpha * 0.4})`;
          ctx.lineWidth = sunR * 0.12;
          ctx.stroke();
          ctx.restore();
          // Sun disc
          const sunDiscGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR);
          sunDiscGrad.addColorStop(0, 'rgba(255,255,220,1)');
          sunDiscGrad.addColorStop(0.5, 'rgba(255,240,120,0.95)');
          sunDiscGrad.addColorStop(1, 'rgba(255,200,60,0.7)');
          ctx.save();
          ctx.shadowBlur = 40; ctx.shadowColor = 'rgba(255,220,80,0.8)';
          ctx.fillStyle = sunDiscGrad;
          ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          // Draw seagulls
          paraibaParticles.current.forEach(p => {
            if (p.type !== 'seagull') return;
            const wingY = Math.sin(p.wingPhase) * p.size * 0.5;
            const fadeIn = Math.min(p.life / 30, 1);
            const fadeOut = p.life > p.maxLife - 40 ? (p.maxLife - p.life) / 40 : 1;
            ctx.save();
            ctx.globalAlpha = p.alpha * fadeIn * fadeOut;
            ctx.strokeStyle = 'rgba(0,0,0,0.85)';
            ctx.lineWidth = 3; ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(p.x - p.size, p.y + wingY);
            ctx.quadraticCurveTo(p.x, p.y - wingY * 0.6, p.x + p.size, p.y + wingY);
            ctx.stroke();
            ctx.restore();
          });

          // Draw sand sparkles
          paraibaParticles.current.forEach(p => {
            if (p.type !== 'sparkle') return;
            ctx.save();
            ctx.globalAlpha = p.alpha;
            // Outer glow
            ctx.shadowBlur = 20; ctx.shadowColor = '#ffe066';
            ctx.fillStyle = '#ffe066';
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
            // Star rays
            ctx.shadowBlur = 10; ctx.shadowColor = '#ffffff';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5; ctx.lineCap = 'round';
            const rays = 4;
            for (let r = 0; r < rays; r++) {
              const angle = (r / rays) * Math.PI + p.wingPhase;
              const inner = p.size * 0.3;
              const outer = p.size * 2.2;
              ctx.beginPath();
              ctx.moveTo(p.x + Math.cos(angle) * inner, p.y + Math.sin(angle) * inner);
              ctx.lineTo(p.x + Math.cos(angle) * outer, p.y + Math.sin(angle) * outer);
              ctx.stroke();
            }
            // Bright white core
            ctx.shadowBlur = 8; ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          });

          // Warm beach vignette (cached)
          const bVig = cachedGradient('paraibaVig', () => {
            const g = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, canvas.height * 0.3, canvas.width / 2, canvas.height / 2, canvas.height * 0.9);
            g.addColorStop(0, 'rgba(0,0,0,0)');
            g.addColorStop(1, 'rgba(30,15,0,0.22)');
            return g;
          });
          ctx.save(); ctx.fillStyle = bVig; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.restore();
        }

        // Draw HILDEGARD ambient effects (School atmosphere)
        if (currentLevel === 'HILDEGARD') {
          const t = timestamp / 1000;

          // Spawn particles
          if (timestamp - lastHildegardParticleSpawn.current > 900) {
            lastHildegardParticleSpawn.current = timestamp;
            const notes = ['♪','♫','♩','♬'];
            const confettiColors = ['#ff6b6b','#ffd93d','#6bcb77','#4d96ff','#ff92d0','#c77dff'];

            // Musical note (less frequent)
            if (Math.random() < 0.3) {
              hildegardParticles.current.push({
                x: Math.random() * canvas.width,
                y: canvas.height + 10,
                vx: (Math.random() - 0.5) * 1.2,
                vy: -(1.0 + Math.random() * 1.5),
                type: 'note', size: 18 + Math.random() * 16,
                alpha: 0, life: 0, maxLife: 220 + Math.random() * 120,
                rotation: (Math.random() - 0.5) * 0.5,
                rotSpeed: (Math.random() - 0.5) * 0.015,
                color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                symbol: notes[Math.floor(Math.random() * notes.length)]
              });
            }
            // Confetti (just 1)
            if (Math.random() < 0.5) {
              hildegardParticles.current.push({
                x: Math.random() * canvas.width,
                y: -10,
                vx: (Math.random() - 0.5) * 2,
                vy: 1.2 + Math.random() * 1.8,
                type: 'confetti', size: 6 + Math.random() * 8,
                alpha: 0.7 + Math.random() * 0.3,
                life: 0, maxLife: 260 + Math.random() * 160,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.12,
                color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                symbol: ''
              });
            }
            // Chalk dust (just 1)
            if (Math.random() < 0.4) {
              hildegardParticles.current.push({
                x: Math.random() * canvas.width * 0.4,
                y: canvas.height * 0.3 + Math.random() * canvas.height * 0.4,
                vx: 0.3 + Math.random() * 0.6,
                vy: -(0.2 + Math.random() * 0.5),
                type: 'chalk', size: 3 + Math.random() * 5,
                alpha: 0, life: 0, maxLife: 100 + Math.random() * 80,
                rotation: 0, rotSpeed: 0,
                color: `rgba(${220 + Math.floor(Math.random()*35)},${220 + Math.floor(Math.random()*35)},${220 + Math.floor(Math.random()*35)},1)`,
                symbol: ''
              });
            }
            // Paper ball (occasional, flies across screen)
            if (Math.random() < 0.35) {
              const dir = Math.random() > 0.5 ? 1 : -1;
              const startY = canvas.height * 0.15 + Math.random() * canvas.height * 0.6;
              hildegardParticles.current.push({
                x: dir === 1 ? -60 : canvas.width + 60,
                y: startY,
                vx: dir * (9 + Math.random() * 7),
                vy: (Math.random() - 0.4) * 2.5,
                type: 'paperball', size: 28 + Math.random() * 24,
                alpha: 0, life: 0, maxLife: 300 + Math.random() * 150,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.25 + Math.random() * 0.3),
                color: '', symbol: ''
              });
            }
          }

          // Update
          hildegardParticles.current.forEach(p => {
            p.x += p.vx; p.y += p.vy; p.rotation += p.rotSpeed; p.life += 1;
            if (p.type === 'note') {
              p.vx += Math.sin(p.life * 0.04) * 0.018;
              const half = p.maxLife / 2;
              p.alpha = p.life < 30 ? p.life / 30 : p.life > p.maxLife - 40 ? (p.maxLife - p.life) / 40 : 0.75;
            }
            if (p.type === 'chalk') {
              const half = p.maxLife / 2;
              p.alpha = p.life < half ? (p.life / half) * 0.5 : ((p.maxLife - p.life) / half) * 0.5;
            }
          });
          hildegardParticles.current = hildegardParticles.current.filter(p =>
            p.life < p.maxLife && p.y < canvas.height + 40 && p.y > -60 && p.x > -60 && p.x < canvas.width + 60
          );

          // Warm classroom light overlay (from top-left window)
          const classLight = ctx.createRadialGradient(canvas.width * 0.1, 0, 20, canvas.width * 0.1, 0, canvas.height * 0.7);
          classLight.addColorStop(0, `rgba(255,245,200,${0.08 + Math.sin(t * 0.3) * 0.02})`);
          classLight.addColorStop(1, 'rgba(255,240,180,0)');
          ctx.save(); ctx.fillStyle = classLight; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.restore();

          // Draw confetti
          hildegardParticles.current.forEach(p => {
            if (p.type !== 'confetti') return;
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
            ctx.restore();
          });

          // Draw musical notes
          hildegardParticles.current.forEach(p => {
            if (p.type !== 'note') return;
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
            ctx.font = `bold ${p.size}px serif`;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.shadowBlur = 12; ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;
            ctx.fillText(p.symbol, 0, 0);
            ctx.restore();
          });

          // Draw chalk dust
          hildegardParticles.current.forEach(p => {
            if (p.type !== 'chalk') return;
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          });

          // Draw paper balls
          hildegardParticles.current.forEach(p => {
            if (p.type !== 'paperball') return;
            const fadeIn = Math.min(p.life / 20, 1);
            const fadeOut = p.life > p.maxLife - 30 ? (p.maxLife - p.life) / 30 : 1;
            ctx.save();
            ctx.globalAlpha = fadeIn * fadeOut;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.drawImage(paperBallRef.current, -p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
          });

          // School vignette (cached)
          const sVig = cachedGradient('hildegardVig', () => {
            const g = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, canvas.height * 0.3, canvas.width / 2, canvas.height / 2, canvas.height * 0.9);
            g.addColorStop(0, 'rgba(0,0,0,0)');
            g.addColorStop(1, 'rgba(10,10,30,0.22)');
            return g;
          });
          ctx.save(); ctx.fillStyle = sVig; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.restore();
        }

        // Draw PARA ambient effects (Amazonian jungle atmosphere)
        if (currentLevel === 'PARA') {
          const t = timestamp / 1000;

          // Spawn particles
          if (timestamp - lastParaParticleSpawn.current > 800) {
            lastParaParticleSpawn.current = timestamp;
            const leafColors = ['#4ade80','#22c55e','#86efac','#a3e635','#bbf7d0','#d9f99d'];
            paraParticles.current.push({
              x: Math.random() * canvas.width,
              y: -20,
              vx: (Math.random() - 0.5) * 1.5,
              vy: 0.8 + Math.random() * 1.4,
              size: 8 + Math.random() * 14,
              rotation: Math.random() * Math.PI * 2,
              rotSpeed: (Math.random() - 0.5) * 0.06,
              alpha: 0.5 + Math.random() * 0.4,
              type: 'leaf',
              color: leafColors[Math.floor(Math.random() * leafColors.length)],
              life: 0,
              maxLife: 280 + Math.random() * 220
            });
            if (Math.random() < 0.7) {
              paraParticles.current.push({
                x: Math.random() * canvas.width,
                y: canvas.height * 0.25 + Math.random() * canvas.height * 0.65,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.4,
                size: 5 + Math.random() * 5,
                rotation: 0, rotSpeed: 0,
                alpha: 1.0,
                type: 'firefly',
                color: Math.random() > 0.5 ? '#fef08a' : '#bbf7d0',
                life: 0,
                maxLife: 160 + Math.random() * 100
              });
            }
          }

          // Update particles
          paraParticles.current.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotSpeed;
            p.life += 1;
            if (p.type === 'leaf') p.vx += Math.sin(p.life * 0.05) * 0.025;
            if (p.type === 'firefly') {
              p.vx += (Math.random() - 0.5) * 0.12;
              p.vy += (Math.random() - 0.5) * 0.08;
              p.vx = Math.max(-0.9, Math.min(0.9, p.vx));
              p.vy = Math.max(-0.6, Math.min(0.6, p.vy));
            }
          });
          paraParticles.current = paraParticles.current.filter(p => p.life < p.maxLife && p.y < canvas.height + 50 && p.x > -80 && p.x < canvas.width + 80);

          // Light shafts (god rays through jungle canopy)
          for (let i = 0; i < 5; i++) {
            const shaftX = (canvas.width / 5.5) * (i + 0.6) + Math.sin(t * 0.18 + i * 1.2) * 35;
            const shaftW = 55 + Math.sin(t * 0.28 + i * 1.5) * 18;
            const alpha = 0.035 + Math.sin(t * 0.4 + i) * 0.012;
            const grad = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.72);
            grad.addColorStop(0, `rgba(190,255,160,${alpha})`);
            grad.addColorStop(1, 'rgba(190,255,160,0)');
            ctx.save();
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(shaftX - shaftW / 2, 0);
            ctx.lineTo(shaftX + shaftW / 2, 0);
            ctx.lineTo(shaftX + shaftW * 1.6, canvas.height * 0.72);
            ctx.lineTo(shaftX - shaftW * 1.6, canvas.height * 0.72);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }

          // Draw leaves
          paraParticles.current.forEach(p => {
            if (p.type !== 'leaf') return;
            const fadeIn = Math.min(p.life / 20, 1);
            const fadeOut = p.life > p.maxLife - 30 ? (p.maxLife - p.life) / 30 : 1;
            ctx.save();
            ctx.globalAlpha = p.alpha * fadeIn * fadeOut;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 4;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });

          // Draw fireflies
          paraParticles.current.forEach(p => {
            if (p.type !== 'firefly') return;
            const pulse = 0.65 + Math.sin(p.life * 0.18) * 0.35;
            ctx.save();
            ctx.globalAlpha = p.alpha * pulse;
            ctx.shadowBlur = 28;
            ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            // Bright core
            ctx.globalAlpha = pulse;
            ctx.shadowBlur = 8;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });

          // Green atmospheric vignette (cached)
          const vigGrad = cachedGradient('paraVig', () => {
            const g = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, canvas.height * 0.28, canvas.width / 2, canvas.height / 2, canvas.height * 0.95);
            g.addColorStop(0, 'rgba(0,0,0,0)');
            g.addColorStop(1, 'rgba(0,35,8,0.28)');
            return g;
          });
          ctx.save();
          ctx.fillStyle = vigGrad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.restore();
        }

        // Draw ESTICA_VEIA ambient effects (old lady dusty house atmosphere)
        if (currentLevel === 'ESTICA_VEIA') {
          // Spawn particles
          if (timestamp - lastEsticaVeiaParticleSpawn.current > 650) {
            lastEsticaVeiaParticleSpawn.current = timestamp;

            // Dust motes - golden floating specks
            for (let i = 0; i < 3; i++) {
              esticaVeiaParticles.current.push({
                x: Math.random() * canvas.width,
                y: canvas.height * 0.1 + Math.random() * canvas.height * 0.85,
                vx: (Math.random() - 0.5) * 0.5,
                vy: -0.25 - Math.random() * 0.35,
                type: 'dust',
                size: 2 + Math.random() * 2.5,
                alpha: 0.35 + Math.random() * 0.35,
                life: 0, maxLife: 220 + Math.random() * 180,
                rotation: 0, rotSpeed: 0,
                color: `hsl(${40 + Math.random() * 25}, 75%, ${72 + Math.random() * 18}%)`
              });
            }

            // Perfume wisps - rising purple circles
            if (Math.random() < 0.55) {
              esticaVeiaParticles.current.push({
                x: canvas.width * 0.08 + Math.random() * canvas.width * 0.84,
                y: canvas.height * 0.45 + Math.random() * canvas.height * 0.45,
                vx: (Math.random() - 0.5) * 0.7,
                vy: -0.9 - Math.random() * 0.7,
                type: 'perfume',
                size: 7 + Math.random() * 10,
                alpha: 0, life: 0, maxLife: 110 + Math.random() * 80,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.04,
                color: `hsl(${265 + Math.random() * 45}, 70%, ${72 + Math.random() * 12}%)`
              });
            }

            // Pills - falling two-tone capsules
            if (Math.random() < 0.38) {
              const pillColors = ['#d8b4fe', '#f0abfc', '#a78bfa', '#fb923c', '#86efac'];
              esticaVeiaParticles.current.push({
                x: Math.random() * canvas.width,
                y: -24,
                vx: (Math.random() - 0.5) * 1.4,
                vy: 0.7 + Math.random() * 1.1,
                type: 'pill',
                size: 13 + Math.random() * 10,
                alpha: 0.8 + Math.random() * 0.2,
                life: 0, maxLife: 320 + Math.random() * 200,
                rotation: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.09,
                color: pillColors[Math.floor(Math.random() * pillColors.length)]
              });
            }
          }

          // Update
          esticaVeiaParticles.current.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.life++;
            p.rotation += p.rotSpeed;
            if (p.type === 'dust') {
              p.vx += Math.sin(p.life * 0.07 + p.x * 0.01) * 0.015;
            }
            if (p.type === 'perfume') {
              const fade = Math.min(p.life / 18, 1) * (1 - p.life / p.maxLife);
              p.alpha = fade * 0.42;
              p.size += 0.14;
              p.vx += Math.sin(p.life * 0.12) * 0.02;
            }
          });
          esticaVeiaParticles.current = esticaVeiaParticles.current.filter(p =>
            p.life < p.maxLife && p.y < canvas.height + 50 && p.y > -60 && p.x > -60 && p.x < canvas.width + 60
          );

          // Draw dust motes
          esticaVeiaParticles.current.forEach(p => {
            if (p.type !== 'dust') return;
            const fade = Math.min(p.life / 30, 1) * Math.max(0, 1 - p.life / p.maxLife);
            ctx.save();
            ctx.globalAlpha = p.alpha * fade;
            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });

          // Draw perfume wisps (expanding circles)
          esticaVeiaParticles.current.forEach(p => {
            if (p.type !== 'perfume') return;
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1.5;
            ctx.shadowBlur = 14;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.stroke();
            // Inner dot
            ctx.globalAlpha = p.alpha * 0.5;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.25, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });

          // Draw pills (two-tone falling capsules)
          esticaVeiaParticles.current.forEach(p => {
            if (p.type !== 'pill') return;
            const fadeIn = Math.min(p.life / 15, 1);
            const fadeOut = p.life > p.maxLife - 35 ? (p.maxLife - p.life) / 35 : 1;
            ctx.save();
            ctx.globalAlpha = p.alpha * fadeIn * fadeOut;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            const w = p.size * 1.9, h = p.size;
            const r = h / 2;
            ctx.beginPath();
            ctx.moveTo(-w / 2 + r, -h / 2);
            ctx.lineTo(w / 2 - r, -h / 2);
            ctx.arcTo(w / 2, -h / 2, w / 2, h / 2, r);
            ctx.lineTo(w / 2 - r, h / 2);
            ctx.arcTo(-w / 2, h / 2, -w / 2, -h / 2, r);
            ctx.closePath();
            const grad = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
            grad.addColorStop(0, p.color);
            grad.addColorStop(0.5, p.color);
            grad.addColorStop(0.5, '#ffffff');
            grad.addColorStop(1, '#ffffff');
            ctx.fillStyle = grad;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.fill();
            ctx.strokeStyle = 'rgba(0,0,0,0.18)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          });

          // Warm amber vignette (cached)
          const evVig = cachedGradient('esticaVeiaVig', () => {
            const g = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, canvas.height * 0.26, canvas.width / 2, canvas.height / 2, canvas.height * 0.94);
            g.addColorStop(0, 'rgba(0,0,0,0)');
            g.addColorStop(1, 'rgba(60,20,0,0.26)');
            return g;
          });
          ctx.save(); ctx.fillStyle = evVig; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.restore();
        }

        // Draw CASA_DO_GRILO ambient effects (band / music stage atmosphere)
        if (currentLevel === 'CASA_DO_GRILO') {
          const t = timestamp / 1000;

          // Stage spotlights (static animated beams from top)
          const spotColors = ['rgba(255,80,180,', 'rgba(80,180,255,', 'rgba(255,220,60,', 'rgba(120,255,100,'];
          const spotPositions = [0.18, 0.42, 0.62, 0.85];
          for (let s = 0; s < 4; s++) {
            const sweep = Math.sin(t * 0.55 + s * 1.3) * 0.08;
            const bx = (spotPositions[s] + sweep) * canvas.width;
            const spread = canvas.width * 0.09;
            const beam = ctx.createLinearGradient(bx, 0, bx, canvas.height * 0.7);
            beam.addColorStop(0, `${spotColors[s]}0.18)`);
            beam.addColorStop(0.5, `${spotColors[s]}0.07)`);
            beam.addColorStop(1, `${spotColors[s]}0)`);
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(bx - spread * 0.3, 0);
            ctx.lineTo(bx + spread * 0.3, 0);
            ctx.lineTo(bx + spread, canvas.height * 0.7);
            ctx.lineTo(bx - spread, canvas.height * 0.7);
            ctx.closePath();
            ctx.fillStyle = beam;
            ctx.fill();
            ctx.restore();
          }

          // Spawn particles
          if (timestamp - lastGriloParticleSpawn.current > 1300) {
            lastGriloParticleSpawn.current = timestamp;

            // Musical notes floating up
            const noteSymbols = ['♪', '♫', '♬', '♩', '🎵', '🎶'];
            const noteColors = ['#f472b6', '#a78bfa', '#facc15', '#34d399', '#60a5fa', '#fb923c'];
            for (let i = 0; i < 1; i++) {
              if (Math.random() < 0.42) {
                const ci = Math.floor(Math.random() * noteColors.length);
                griloParticles.current.push({
                  x: canvas.width * 0.05 + Math.random() * canvas.width * 0.9,
                  y: canvas.height * 0.7 + Math.random() * canvas.height * 0.25,
                  vx: (Math.random() - 0.5) * 1.2,
                  vy: -(1.1 + Math.random() * 1.4),
                  type: 'note',
                  size: 18 + Math.random() * 18,
                  alpha: 0.8 + Math.random() * 0.2,
                  life: 0, maxLife: 180 + Math.random() * 160,
                  color: noteColors[ci],
                  phase: Math.random() * Math.PI * 2,
                  symbol: noteSymbols[Math.floor(Math.random() * noteSymbols.length)]
                });
              }
            }

            // Sound wave rings from random points
            if (Math.random() < 0.28) {
              griloParticles.current.push({
                x: canvas.width * 0.1 + Math.random() * canvas.width * 0.8,
                y: canvas.height * 0.2 + Math.random() * canvas.height * 0.65,
                vx: 0, vy: 0,
                type: 'wave',
                size: 8, alpha: 0,
                life: 0, maxLife: 90 + Math.random() * 50,
                color: Math.random() > 0.5 ? '#f472b6' : '#a78bfa',
                phase: 0, symbol: ''
              });
            }

            // Sparkle dots (like stage lights)
            if (Math.random() < 0.32) {
              const sparkColors = ['#ffe066', '#ff80c0', '#80d4ff', '#aaffaa'];
              griloParticles.current.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height * 0.55,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.6,
                type: 'spark',
                size: 3 + Math.random() * 4,
                alpha: 0.7 + Math.random() * 0.3,
                life: 0, maxLife: 100 + Math.random() * 80,
                color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
                phase: Math.random() * Math.PI * 2, symbol: ''
              });
            }
          }

          // Update
          griloParticles.current.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.life++;
            if (p.type === 'note') {
              p.vx += Math.sin(p.life * 0.09 + p.phase) * 0.04;
            }
            if (p.type === 'wave') {
              const prog = p.life / p.maxLife;
              p.size = 8 + prog * 140;
              p.alpha = (1 - prog) * 0.4;
            }
            if (p.type === 'spark') {
              p.alpha = (0.7 + Math.random() * 0.3) * (1 - p.life / p.maxLife);
            }
          });
          griloParticles.current = griloParticles.current.filter(p =>
            p.life < p.maxLife && p.y > -80 && p.x > -80 && p.x < canvas.width + 80
          );

          // Draw sound waves
          griloParticles.current.forEach(p => {
            if (p.type !== 'wave') return;
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1.5;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.stroke();
            if (p.size > 30) {
              ctx.globalAlpha = p.alpha * 0.5;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
              ctx.stroke();
            }
            ctx.restore();
          });

          // Draw sparkles
          griloParticles.current.forEach(p => {
            if (p.type !== 'spark') return;
            const pulse = 0.6 + Math.sin(p.life * 0.22 + p.phase) * 0.4;
            ctx.save();
            ctx.globalAlpha = p.alpha * pulse;
            ctx.shadowBlur = 14;
            ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;
            // Star shape
            ctx.translate(p.x, p.y);
            ctx.beginPath();
            for (let i = 0; i < 4; i++) {
              const angle = (i / 4) * Math.PI * 2;
              const inner = p.size * 0.3;
              ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
              ctx.lineTo(Math.cos(angle + Math.PI / 4) * p.size, Math.sin(angle + Math.PI / 4) * p.size);
            }
            ctx.fill();
            ctx.restore();
          });

          // Draw musical notes
          griloParticles.current.forEach(p => {
            if (p.type !== 'note') return;
            const fadeIn = Math.min(p.life / 15, 1);
            const fadeOut = p.life > p.maxLife - 40 ? (p.maxLife - p.life) / 40 : 1;
            const wobble = Math.sin(p.life * 0.1 + p.phase) * 0.25;
            ctx.save();
            ctx.globalAlpha = p.alpha * fadeIn * fadeOut;
            ctx.translate(p.x, p.y);
            ctx.rotate(wobble);
            ctx.font = `bold ${p.size}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowBlur = 16;
            ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;
            ctx.fillText(p.symbol, 0, 0);
            ctx.restore();
          });

          // Dark stage vignette with slight purple tint (cached)
          const gVig = cachedGradient('griloVig', () => {
            const g = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, canvas.height * 0.2, canvas.width / 2, canvas.height / 2, canvas.height * 0.96);
            g.addColorStop(0, 'rgba(0,0,0,0)');
            g.addColorStop(1, 'rgba(15,0,30,0.32)');
            return g;
          });
          ctx.save(); ctx.fillStyle = gVig; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.restore();
        }

        // Draw Estica Véia character in Estica Véia level (Background layer)
        if (currentLevel === 'ESTICA_VEIA') {
          const now = timestamp;
          if (!esticaVeiaAnim.current.active && now - esticaVeiaAnim.current.lastSpawnTime > 20000) {
            esticaVeiaAnim.current.active = true;
            esticaVeiaAnim.current.direction = Math.random() > 0.5 ? 1 : -1;
            esticaVeiaAnim.current.x = esticaVeiaAnim.current.direction === 1 ? -esticaVeiaAnim.current.width : canvas.width;
            esticaVeiaAnim.current.y = canvas.height - 380;
            esticaVeiaAnim.current.lastSpawnTime = now;
            esticaVeiaAnim.current.isNight = esticaVeiaIsNightRef.current;
          }

          if (esticaVeiaAnim.current.active) {
            esticaVeiaAnim.current.x += esticaVeiaAnim.current.speed * esticaVeiaAnim.current.direction;
            
            ctx.save();
            const useNight = !!esticaVeiaAnim.current.isNight;
            const charImg = useNight ? esticaVeiaCharNightRef.current : esticaVeiaCharRef.current;
            // Day image faces left; night image faces right. Flip accordingly.
            const facesRight = useNight;
            const flip = facesRight ? esticaVeiaAnim.current.direction === -1 : esticaVeiaAnim.current.direction === 1;
            if (flip) {
              ctx.translate(esticaVeiaAnim.current.x + esticaVeiaAnim.current.width, esticaVeiaAnim.current.y);
              ctx.scale(-1, 1);
              ctx.drawImage(charImg, 0, 0, esticaVeiaAnim.current.width, esticaVeiaAnim.current.height);
            } else {
              ctx.drawImage(charImg, esticaVeiaAnim.current.x, esticaVeiaAnim.current.y, esticaVeiaAnim.current.width, esticaVeiaAnim.current.height);
            }
            ctx.restore();

            if ((esticaVeiaAnim.current.direction === 1 && esticaVeiaAnim.current.x > canvas.width) ||
                (esticaVeiaAnim.current.direction === -1 && esticaVeiaAnim.current.x + esticaVeiaAnim.current.width < 0)) {
              esticaVeiaAnim.current.active = false;
            }
          }
        }
      } else {
        ctx.fillStyle = '#2d6a4f';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // --- UPDATE ---

      // Player Movement
      let currentSpeed = playerState.current.speed;
      if (burronesActiveRef.current) {
          currentSpeed *= 2.5;
      }
      if (energyActiveRef.current) {
          currentSpeed *= 2;
      }
      if (playerSlowedRef.current) {
          currentSpeed *= 0.4;
      }
      currentSpeed *= lucaoSpeedMultiplier;
      
      // Spawn rain drops when umbrella is active
      if (umbrellaActiveRef.current && timestamp - lastRainDropTime.current > 400) { // Increased from 100 to 400 to fall fewer
        rainDrops.current.push({
          x: Math.random() * canvas.width,
          y: -20,
          width: 8,
          height: 20,
          speed: 12 + Math.random() * 4,
          active: true,
          type: 'RAIN_DROP'
        });
        lastRainDropTime.current = timestamp;
      }
      
      // Update rain drops
      rainDrops.current.forEach(drop => {
        drop.y += drop.speed;
        if (drop.y > canvas.height) {
          drop.active = false;
        }
      });
      rainDrops.current = rainDrops.current.filter(d => d.active);
      if (keys.current.has('ArrowLeft') || keys.current.has('KeyA')) {
        playerState.current.x -= currentSpeed;
      }
      if (keys.current.has('ArrowRight') || keys.current.has('KeyD')) {
        playerState.current.x += currentSpeed;
      }
      // Clamp player to screen
      playerState.current.x = Math.max(0, Math.min(canvas.width - playerState.current.width, playerState.current.x));

      // Spawn Enemies
      if (timestamp - lastSpawnTime.current > 1000 - Math.min(score * 10, 700)) { 
        const timeElapsed = (timestamp - gameStartTime.current) / 1000;
        const baseSpawnCount = 1;
        const additionalSpawnProbability = Math.floor(timeElapsed / 90) * 0.05;
        const spawnMultiplier = baseSpawnCount + Math.floor(additionalSpawnProbability) + (Math.random() < (additionalSpawnProbability % 1) ? 1 : 0);

        for (let i = 0; i < spawnMultiplier; i++) {
          const spawnRight = Math.random() > 0.5;
          let enemyY = 50 + Math.random() * (canvas.height - 450);
          
          // Prevent spawning too close to player on Y axis
          const playerY = playerState.current.y;
          const minDistY = 150;
          if (Math.abs(enemyY - playerY) < minDistY) {
            if (enemyY > playerY) {
              enemyY = Math.min(canvas.height - 450, enemyY + minDistY);
            } else {
              enemyY = Math.max(50, enemyY - minDistY);
            }
          }
          
          // Decide type
          let type: 'NORMAL' | 'BLUE' | 'RED' | 'PURPLE' = 'NORMAL';
          const typeRoll = Math.random();
          
          // Boost drop logic restricted to PARA level
          const canDropBoost = currentLevel === 'PARA';
          
          // As time/score increases, colored alligators become more frequent
          // Starting at low frequency and increasing significantly with score
          const blueChance = 0.15 + Math.min(score * 0.0005, 0.25);   // Max 40%
          const redChance = 0.05 + Math.min(score * 0.0003, 0.20);    // Max 25%
          const purpleChance = 0.02 + Math.min(score * 0.0002, 0.13); // Max 15%

          if (typeRoll < purpleChance) {
            type = 'PURPLE';
          } else if (typeRoll < purpleChance + redChance) {
            type = 'RED';
          } else if (typeRoll < purpleChance + redChance + blueChance) {
            type = 'BLUE';
          }

          let speedMult = 1;
          if (type === 'BLUE') speedMult = 1.5;
          if (type === 'RED') speedMult = 2;
          if (type === 'PURPLE') speedMult = 3;

          enemies.current.push({
            x: spawnRight ? canvas.width : -210,
            y: enemyY,
            width: 210,
            height: 150,
            speed: (2 + Math.random() * 2 + (score * 0.05)) * speedMult,
            direction: spawnRight ? -1 : 1,
            type: type,
            active: true,
            isNight: currentLevel === 'ESTICA_VEIA' ? esticaVeiaIsNightRef.current : undefined,
            canShoot: currentLevel === 'ESTICA_VEIA' && esticaVeiaIsNightRef.current && Math.random() < 0.4,
            lastShot: timestamp,
          });
        }
        lastSpawnTime.current = timestamp;
      }

      // Spawn Paper Planes (Hildegard level only)
      if (currentLevel === 'HILDEGARD' && timestamp - lastPlaneSpawnTime.current > 4000) {
        const planeType = Math.random() < 0.3 ? 'SLIME_PLANE' : 'PAPER_PLANE';
        const planeX = Math.random() * (canvas.width - 160);
        paperPlanes.current.push({
          x: planeX,
          y: -200,
          width: 160,
          height: 120,
          speed: 15 + Math.random() * 5,
          active: true,
          type: planeType
        });
        lastPlaneSpawnTime.current = timestamp;
      }

      // Update Paper Planes
      paperPlanes.current.forEach(plane => {
        plane.y += plane.speed;
        if (plane.y > canvas.height + 100) plane.active = false;
        
        // Collision with player
        if (
          plane.active &&
          plane.x < playerState.current.x + playerState.current.width &&
          plane.x + plane.width > playerState.current.x &&
          plane.y < playerState.current.y + playerState.current.height &&
          plane.y + plane.height > playerState.current.y
        ) {
          plane.active = false;
          playSound(lifeHitSound);
          setLives(prev => {
            const newLives = prev - 1;
            if (newLives <= 0) endGame();
            return newLives;
          });
          
          // Slime plane slows the player
          if (plane.type === 'SLIME_PLANE') {
            setPlayerSlowed(true);
            if (slowTimer.current) clearTimeout(slowTimer.current);
            slowTimer.current = setTimeout(() => setPlayerSlowed(false), 5000);
            toast({ title: "GOSMA!", description: "Você está lento por 5 segundos!" });
          }
        }
      });
      
      // Cleanup paper planes
      paperPlanes.current = paperPlanes.current.filter(p => p.active);

      // Spawn red musical notes (Casa do Grilo level only)
      if (currentLevel === 'CASA_DO_GRILO' && timestamp - lastNoteSpawnTime.current > 3500) {
        const noteX = Math.random() * (canvas.width - 90);
        musicalNotes.current.push({
          x: noteX,
          y: -110,
          width: 90,
          height: 100,
          speed: 16 + Math.random() * 6,
          active: true,
        });
        lastNoteSpawnTime.current = timestamp;
      }

      // Update musical notes
      musicalNotes.current.forEach(note => {
        note.y += note.speed;
        if (note.y > canvas.height + 100) note.active = false;

        if (
          note.active &&
          note.x < playerState.current.x + playerState.current.width &&
          note.x + note.width > playerState.current.x &&
          note.y < playerState.current.y + playerState.current.height &&
          note.y + note.height > playerState.current.y
        ) {
          note.active = false;
          playSound(lifeHitSound);
          setLives(prev => {
            const newLives = prev - 1;
            if (newLives <= 0) endGame();
            return newLives;
          });
        }
      });
      musicalNotes.current = musicalNotes.current.filter(n => n.active);

      // Repolho Filho Fish: expiry check + shoot homing projectile every 3s
      if (repolhoActiveRef.current) {
        const nowR = Date.now();
        if (repolhoEndsAtRef.current > 0 && nowR >= repolhoEndsAtRef.current) {
          setRepolhoActive(false);
          repolhoEndsAtRef.current = 0;
          repolhoRemainingMsRef.current = 0;
          repolhoCooldownUntilRef.current = nowR + 20000;
          if (repolhoMusic.current) {
            try { repolhoMusic.current.pause(); repolhoMusic.current.currentTime = 0; } catch {}
          }
          if (audioRef.current) { try { audioRef.current.play().catch(() => {}); } catch {} }
        }
        if (nowR - lastRepolhoShotRef.current >= 3000) {
          const hasEnemy = enemies.current.some(e => e.active);
          if (hasEnemy) {
            bullets.current.push({
              x: canvas.width / 2 - 18,
              y: 160,
              width: 36,
              height: 36,
              speed: 14,
              vx: 0,
              vy: 8,
              active: true,
              type: 'REPOLHO_HOMING'
            });
            lastRepolhoShotRef.current = nowR;
          }
        }
      }

      // Update Bullets
      bullets.current.forEach(b => {
        // Guitar Bullet Bounce Logic
        if ((b.type as string) === 'GUITAR_BULLET') {
          b.x += b.vx || 0;
          b.y += b.vy || 0;
          
          if (b.x <= 0 || b.x + b.width >= gameWidth) {
            b.vx = -(b.vx || 0);
            b.x = b.x <= 0 ? 0 : gameWidth - b.width;
          }
          if (b.y <= 0 || b.y + b.height >= gameHeight) {
            b.vy = -(b.vy || 0);
            b.y = b.y <= 0 ? 0 : gameHeight - b.height;
          }
        } else if (b.type === 'ENERGY_ITEM') {
          b.vx = 0;
          b.y += b.vy || -b.speed;
        } else if (b.type === 'NUMBER_6_ITEM') {
          b.y += b.vy || -b.speed;
          b.x += b.vx || 0;
        } else if (b.type === 'PET_BULLET' || (b.type as string) === 'BASS_BULLET' || (b.type as string) === 'GUITAR_BULLET') {
          b.x += b.vx || 0;
          b.y += b.vy || 0;
        } else if (b.type === 'REPOLHO_HOMING') {
          let target: GameEntity | null = null;
          let bestDist = Infinity;
          enemies.current.forEach(e => {
            if (!e.active) return;
            const dx = (e.x + e.width / 2) - (b.x + b.width / 2);
            const dy = (e.y + e.height / 2) - (b.y + b.height / 2);
            const d = dx * dx + dy * dy;
            if (d < bestDist) { bestDist = d; target = e; }
          });
          const homingSpeed = 14;
          if (target) {
            const t = target as GameEntity;
            const dx = (t.x + t.width / 2) - (b.x + b.width / 2);
            const dy = (t.y + t.height / 2) - (b.y + b.height / 2);
            const m = Math.sqrt(dx * dx + dy * dy) || 1;
            const desiredVx = (dx / m) * homingSpeed;
            const desiredVy = (dy / m) * homingSpeed;
            b.vx = (b.vx || 0) * 0.85 + desiredVx * 0.15;
            b.vy = (b.vy || 0) * 0.85 + desiredVy * 0.15;
          }
          b.x += b.vx || 0;
          b.y += b.vy || 0;
        } else {
          b.x += b.vx || 0;
          b.y += b.vy || -b.speed;
        }
        if (b.y < -100 || b.y > canvas.height + 100 || b.x < -100 || b.x > canvas.width + 100) b.active = false;
      });

      // Update Items
      items.current.forEach(item => {
        item.y += item.speed;
        if (item.y > canvas.height) item.active = false;

          // Collection detection
        if (
          item.active &&
          item.x < playerState.current.x + playerState.current.width &&
          item.x + item.width > playerState.current.x &&
          item.y < playerState.current.y + playerState.current.height &&
          item.y + item.height > playerState.current.y
        ) {
          item.active = false;
          playSound(powerupSound);

          if (item.type === 'BURRONES_SHOE') {
            playSound(shoeCollectSound);
            if (burronesTimer.current) clearTimeout(burronesTimer.current);
            setBurronesActive(true);
            burronesTimer.current = setTimeout(() => setBurronesActive(false), 20000);
            
            setShowTenisText(true);
            if (tenisTextTimer.current) clearTimeout(tenisTextTimer.current);
            tenisTextTimer.current = setTimeout(() => setShowTenisText(false), 2000);
            return;
          }

          // Desativa outros power-ups (exceto tênis) antes de ativar o novo
          setExplosionActive(false);
          setPowerUpActive(false);
          setEnergyActive(false);
          setNumber6Active(false);
          setGasolineActive(false);
          setBassShotsRemaining(0);
          setGuitarActive(false);

          if (explosionTimer.current) clearTimeout(explosionTimer.current);
          if (powerUpTimer.current) clearTimeout(powerUpTimer.current);
          if (energyTimer.current) clearTimeout(energyTimer.current);
          if (number6Timer.current) clearTimeout(number6Timer.current);
          if (gasolineTimer.current) clearTimeout(gasolineTimer.current);
          if (guitarTimer.current) clearTimeout(guitarTimer.current);

          if (item.type === 'EXPLOSION_ITEM') {
            playSound(canoSound);
            setExplosionActive(true);
            explosionTimer.current = setTimeout(() => setExplosionActive(false), 10000); // 10s duration
            
            setShowCanoText(true);
            if (canoTextTimer.current) clearTimeout(canoTextTimer.current);
            canoTextTimer.current = setTimeout(() => setShowCanoText(false), 2000);
          } else if (item.type === 'SANDWICH_ITEM') {
            playSound(breadCollectSound);
            setPowerUpActive(true);
            powerUpTimer.current = setTimeout(() => setPowerUpActive(false), 8000);
            
            setShowBreadText(true);
            if (breadTextTimer.current) clearTimeout(breadTextTimer.current);
            breadTextTimer.current = setTimeout(() => setShowBreadText(false), 2000);
          } else if (item.type === 'ENERGY_ITEM') {
            playSound(energyCollectSound);
            setEnergyActive(true);
            energyTimer.current = setTimeout(() => setEnergyActive(false), 5000);
            
            setShowEnergyText(true);
            if (energyTextTimer.current) clearTimeout(energyTextTimer.current);
            energyTextTimer.current = setTimeout(() => setShowEnergyText(false), 2000);
          } else if (item.type === 'NUMBER_6_ITEM') {
            playSound(number6CollectSound);
            setNumber6Active(true);
            number6Timer.current = setTimeout(() => setNumber6Active(false), 6600); // 6.6s duration
            
            setShowNumber6Text(true);
            if (number6TextTimer.current) clearTimeout(number6TextTimer.current);
            number6TextTimer.current = setTimeout(() => setShowNumber6Text(false), 2000);
          } else if (item.type === 'GASOLINE_CAN') {
            playSound(gasolineCollectSound);
            setGasolineActive(true);
            gasolineTimer.current = setTimeout(() => setGasolineActive(false), 8000);
            
            setShowFuelText(true);
            if (fuelTextTimer.current) clearTimeout(fuelTextTimer.current);
            fuelTextTimer.current = setTimeout(() => setShowFuelText(false), 2000);
          } else if (item.type === 'REPOLHO_FILHO') {
            playSound(repolhoCollectSound);
            setRepolhoActive(true);
            repolhoActivatedAtRef.current = Date.now();
            lastRepolhoShotRef.current = Date.now();
            repolhoEndsAtRef.current = Date.now() + 30000;
            repolhoRemainingMsRef.current = 0;
            if (audioRef.current) { try { audioRef.current.pause(); } catch {} }
            if (repolhoMusic.current) {
              try {
                repolhoMusic.current.pause();
                const dur = repolhoMusic.current.duration;
                if (isFinite(dur) && dur > 30) {
                  repolhoMusic.current.currentTime = Math.random() * (dur - 30);
                } else {
                  repolhoMusic.current.currentTime = 0;
                }
                repolhoMusic.current.volume = 1.0;
                repolhoMusic.current.muted = musicMuted;
                repolhoMusic.current.play().catch(() => {});
              } catch {}
            }
            
            setShowRepolhoText(true);
            if (repolhoTextTimer.current) clearTimeout(repolhoTextTimer.current);
            repolhoTextTimer.current = setTimeout(() => setShowRepolhoText(false), 2000);
          } else if (item.type === 'UMBRELLA_ITEM') {
            playSound(umbrellaCollectSound);
            if (umbrellaTimer.current) clearTimeout(umbrellaTimer.current);
            setUmbrellaActive(true);
            umbrellaTimer.current = setTimeout(() => {
                setUmbrellaActive(false);
                umbrellaTimer.current = null;
            }, 10000);
            
            setShowUmbrellaText(true);
            if (umbrellaTextTimer.current) clearTimeout(umbrellaTextTimer.current);
            umbrellaTextTimer.current = setTimeout(() => setShowUmbrellaText(false), 2000);
          } else if (item.type === 'BASS_ITEM') {
            playSound(bassCollectSound);
            setBassShotsRemaining(3);
            
            setShowBassText(true);
            if (bassTextTimer.current) clearTimeout(bassTextTimer.current);
            bassTextTimer.current = setTimeout(() => setShowBassText(false), 2000);
          } else if (item.type === 'GUITAR_ITEM') {
            playSound(guitarCollectSound);
            setGuitarActive(true);
            
            setShowGuitarText(true);
            if (guitarTextTimer.current) clearTimeout(guitarTextTimer.current);
            guitarTextTimer.current = setTimeout(() => setShowGuitarText(false), 2000);
          } else if ((item.type as any) === 'LUCAO_CUBE') {
            const effectRoll = Math.random();
            if (effectRoll < 0.95) {
              // Effect 1: Random boost from previous levels
              const boosts: Array<'EXPLOSION_ITEM' | 'SANDWICH_ITEM' | 'ENERGY_ITEM' | 'NUMBER_6_ITEM' | 'BURRONES_SHOE' | 'GASOLINE_CAN' | 'REPOLHO_FILHO' | 'UMBRELLA_ITEM'> = 
                ['EXPLOSION_ITEM', 'SANDWICH_ITEM', 'ENERGY_ITEM', 'NUMBER_6_ITEM', 'BURRONES_SHOE', 'GASOLINE_CAN', 'REPOLHO_FILHO', 'UMBRELLA_ITEM'];
              const repolhoBlocked = repolhoActiveRef.current || Date.now() < repolhoCooldownUntilRef.current;
              const availableBoosts = repolhoBlocked ? boosts.filter(b => b !== 'REPOLHO_FILHO') : boosts;
              const randomBoost = availableBoosts[Math.floor(Math.random() * availableBoosts.length)];
              
              if (randomBoost === 'EXPLOSION_ITEM') {
                playSound(canoSound);
                setExplosionActive(true);
                explosionTimer.current = setTimeout(() => setExplosionActive(false), 10000);
                setShowCanoText(true);
                if (canoTextTimer.current) clearTimeout(canoTextTimer.current);
                canoTextTimer.current = setTimeout(() => setShowCanoText(false), 2000);
              } else if (randomBoost === 'SANDWICH_ITEM') {
                playSound(breadCollectSound);
                setPowerUpActive(true);
                powerUpTimer.current = setTimeout(() => setPowerUpActive(false), 8000);
                setShowBreadText(true);
                if (breadTextTimer.current) clearTimeout(breadTextTimer.current);
                breadTextTimer.current = setTimeout(() => setShowBreadText(false), 2000);
              } else if (randomBoost === 'ENERGY_ITEM') {
                playSound(energyCollectSound);
                setEnergyActive(true);
                energyTimer.current = setTimeout(() => setEnergyActive(false), 5000);
                setShowEnergyText(true);
                if (energyTextTimer.current) clearTimeout(energyTextTimer.current);
                energyTextTimer.current = setTimeout(() => setShowEnergyText(false), 2000);
              } else if (randomBoost === 'NUMBER_6_ITEM') {
                playSound(number6CollectSound);
                setNumber6Active(true);
                number6Timer.current = setTimeout(() => setNumber6Active(false), 6600);
                setShowNumber6Text(true);
                if (number6TextTimer.current) clearTimeout(number6TextTimer.current);
                number6TextTimer.current = setTimeout(() => setShowNumber6Text(false), 2000);
              } else if (randomBoost === 'BURRONES_SHOE') {
                playSound(shoeCollectSound);
                if (burronesTimer.current) clearTimeout(burronesTimer.current);
                setBurronesActive(true);
                burronesTimer.current = setTimeout(() => setBurronesActive(false), 20000);
                setShowTenisText(true);
                if (tenisTextTimer.current) clearTimeout(tenisTextTimer.current);
                tenisTextTimer.current = setTimeout(() => setShowTenisText(false), 2000);
              } else if (randomBoost === 'GASOLINE_CAN') {
                playSound(gasolineCollectSound); 
                setGasolineActive(true);
                gasolineTimer.current = setTimeout(() => setGasolineActive(false), 8000);
                setShowFuelText(true);
                if (fuelTextTimer.current) clearTimeout(fuelTextTimer.current);
                fuelTextTimer.current = setTimeout(() => setShowFuelText(false), 2000);
              } else if (randomBoost === 'REPOLHO_FILHO') {
                playSound(repolhoCollectSound);
                setRepolhoActive(true);
                repolhoActivatedAtRef.current = Date.now();
                lastRepolhoShotRef.current = Date.now();
                if (audioRef.current) { try { audioRef.current.pause(); } catch {} }
                if (repolhoMusic.current) {
                  try {
                    repolhoMusic.current.pause();
                    const dur = repolhoMusic.current.duration;
                    if (isFinite(dur) && dur > 30) {
                      repolhoMusic.current.currentTime = Math.random() * (dur - 30);
                    } else {
                      repolhoMusic.current.currentTime = 0;
                    }
                    repolhoMusic.current.volume = 1.0;
                    repolhoMusic.current.muted = musicMuted;
                    repolhoMusic.current.play().catch(() => {});
                  } catch {}
                }
                repolhoTimer.current = setTimeout(() => {
                  setRepolhoActive(false);
                  repolhoCooldownUntilRef.current = Date.now() + 20000;
                  if (repolhoMusic.current) {
                    try { repolhoMusic.current.pause(); repolhoMusic.current.currentTime = 0; } catch {}
                  }
                  if (audioRef.current) { try { audioRef.current.play().catch(() => {}); } catch {} }
                }, 30000);
                setShowRepolhoText(true);
                if (repolhoTextTimer.current) clearTimeout(repolhoTextTimer.current);
                repolhoTextTimer.current = setTimeout(() => setShowRepolhoText(false), 2000);
              } else if (randomBoost === 'UMBRELLA_ITEM') {
                playSound(umbrellaCollectSound);
                setUmbrellaActive(true);
                if (umbrellaTimer.current) clearTimeout(umbrellaTimer.current);
                umbrellaTimer.current = setTimeout(() => {
                    setUmbrellaActive(false);
                    umbrellaTimer.current = null;
                }, 10000);
                setShowUmbrellaText(true);
                if (umbrellaTextTimer.current) clearTimeout(umbrellaTextTimer.current);
                umbrellaTextTimer.current = setTimeout(() => setShowUmbrellaText(false), 2000);
              }
              toast({ title: "CUBO DO LUCÃO!", description: `EFEITO ALEATÓRIO: ${randomBoost}` });
            } else {
              playSound(loseLivesSound);
              playSound(lifeHitSound);
              setLives(prev => {
                const newLives = prev - 1;
                if (newLives <= 0) endGame();
                return newLives;
              });
              setShowLostLivesText(true);
              if (lostLivesTextTimer.current) clearTimeout(lostLivesTextTimer.current);
              lostLivesTextTimer.current = setTimeout(() => setShowLostLivesText(false), 2000);
              toast({ variant: "destructive", title: "CUBO DO LUCÃO!", description: "AZAR! VOCÊ PERDEU 1 VIDA!" });
            }
          } else if ((item.type as any) === 'TROLL_ITEM') {
            setTrollActive(true);
            if (audioRef.current) {
                audioRef.current.pause();
            }
            toast({ title: "BURRONES DA FÉ!", description: "VOCÊ FOI TROLLADO!" });
          }
        }
      });

      // Spawn Troll Popups
      if (trollActiveRef.current && timestamp - lastPopupSpawnTime.current > 350) {
        const sizeRoll = Math.random();
        const width = sizeRoll < 0.3 ? 200 : sizeRoll < 0.7 ? 400 : 600;
        const height = width * 0.4; // Approx discord msg ratio
        trollPopups.current.push({
            x: Math.random() * (canvas.width - width),
            y: Math.random() * (canvas.height - height),
            width: width,
            height: height,
            imgIndex: Math.floor(Math.random() * 18),
            startTime: timestamp
        });
        
        if (trollSoundRef.current && !sfxMutedRef.current) {
            try {
              trollSoundRef.current.currentTime = 0;
              trollSoundRef.current.volume = 0.3;
              trollSoundRef.current.play().catch(() => {});
            } catch {}
        }
        lastPopupSpawnTime.current = timestamp;
      }

      // Cleanup expired troll popups (TTL ~4s, hard cap 20)
      if (trollPopups.current.length > 0) {
        trollPopups.current = trollPopups.current.filter(p => timestamp - p.startTime < 4000);
        if (trollPopups.current.length > 20) {
          trollPopups.current.splice(0, trollPopups.current.length - 20);
        }
      }

      // Update Enemies
      enemies.current.forEach(e => {
        e.x += e.speed * (e.direction || 1);

        // Night enemies shoot orange projectiles at the player
        if (e.active && e.canShoot && e.x > -50 && e.x < canvas.width + 50) {
          if (timestamp - (e.lastShot || 0) > 2500 + Math.random() * 1500) {
            e.lastShot = timestamp;
            const sx = e.x + e.width / 2 - 10;
            const sy = e.y + e.height / 2;
            const tx = playerState.current.x + playerState.current.width / 2;
            const ty = playerState.current.y + playerState.current.height / 2;
            const dx = tx - sx;
            const dy = ty - sy;
            const m = Math.sqrt(dx * dx + dy * dy) || 1;
            const sp = 5;
            bullets.current.push({
              x: sx,
              y: sy,
              width: 20,
              height: 20,
              speed: sp,
              vx: (dx / m) * sp,
              vy: (dy / m) * sp,
              type: 'ENEMY_BULLET',
              active: true,
            });
          }
        }
        
        if ((e.direction === 1 && e.x > canvas.width) || (e.direction === -1 && e.x + e.width < 0)) {
          if (e.active) {
            e.active = false;
            playSound(lifeHitSound);
            setLives(prev => {
              const newLives = prev - 1;
              if (newLives <= 0) endGame();
              return newLives;
            });
          }
        }
      });

      // Collision Detection
      bullets.current.forEach(b => {
        if (!b.active) return;
        if (b.type === 'ENEMY_BULLET') {
          // Collide with player
          if (
            b.x < playerState.current.x + playerState.current.width &&
            b.x + b.width > playerState.current.x &&
            b.y < playerState.current.y + playerState.current.height &&
            b.y + b.height > playerState.current.y
          ) {
            b.active = false;
            playSound(lifeHitSound);
            setLives(prev => {
              const newLives = prev - 1;
              if (newLives <= 0) endGame();
              return newLives;
            });
          }
          return;
        }
        enemies.current.forEach(e => {
          if (!e.active) return;
          if (
            b.x < e.x + e.width &&
            b.x + b.width > e.x &&
            b.y < e.y + e.height &&
            b.y + b.height > e.y
          ) {
            if (b.type !== 'ENERGY_ITEM' && (b.type as string) !== 'GUITAR_BULLET') {
              b.active = false;
            }
            if ((b.type as string) === 'GUITAR_BULLET') {
              b.killCount = (b.killCount || 0) + 1;
              if (b.killCount >= 4) {
                b.active = false;
              }
            }
            e.active = false;
            playSound(hitSound);
            const gasMult = (gasolineActiveRef.current && b.type === 'FIRE_BULLET') ? 2.5 : 1;
            const num6Mult = number6ActiveRef.current ? 6 : 1;
            const nightMult = e.isNight ? 3 : 1;
            const multiplier = Math.max(gasMult, num6Mult, nightMult, lucaoScoreMultiplier);
            setScore(prev => prev + (e.type === 'PURPLE' ? 50 : e.type === 'RED' ? 30 : e.type === 'BLUE' ? 20 : 10) * multiplier);
            
            // Fire Explosion Effect (Combustível88) - Area damage
            if (b.type === 'FIRE_BULLET' && gasolineActiveRef.current) {
              playSound(fuelExplosionSound);
              const explosionRadius = 400;
              const explosionCenterX = e.x + e.width / 2;
              const explosionCenterY = e.y + e.height / 2;
              
              visualExplosions.current.push({
                x: explosionCenterX - 200,
                y: explosionCenterY - 200,
                width: 400,
                height: 400,
                startTime: timestamp,
                duration: 500,
                active: true
              });
              
              enemies.current.forEach(nearbyEnemy => {
                if (!nearbyEnemy.active || nearbyEnemy === e) return;
                const enemyCenterX = nearbyEnemy.x + nearbyEnemy.width / 2;
                const enemyCenterY = nearbyEnemy.y + nearbyEnemy.height / 2;
                const distance = Math.sqrt(
                  Math.pow(enemyCenterX - explosionCenterX, 2) + 
                  Math.pow(enemyCenterY - explosionCenterY, 2)
                );
                if (distance <= explosionRadius) {
                  nearbyEnemy.active = false;
                  const nbNightMult = nearbyEnemy.isNight ? 3 : 1;
                  const nbMult = Math.max(gasMult, num6Mult, nbNightMult, lucaoScoreMultiplier);
                  setScore(prev => prev + (nearbyEnemy.type === 'PURPLE' ? 50 : nearbyEnemy.type === 'RED' ? 30 : nearbyEnemy.type === 'BLUE' ? 20 : 10) * nbMult);
                }
              });
            }
            
            // Explosion Effect (Cano)
            if (explosionActiveRef.current && b.type === 'EXPLOSION_ITEM') {
              playSound(canoSound);
              const diagonals = [
                { vx: 6, vy: 6 },   // Bottom-right
                { vx: -6, vy: 6 },  // Bottom-left
                { vx: 6, vy: -6 },  // Top-right
                { vx: -6, vy: -6 }  // Top-left
              ];
              diagonals.forEach(dir => {
                bullets.current.push({
                  x: b.x,
                  y: b.y,
                  width: 15,
                  height: 15,
                  speed: 6,
                  vx: dir.vx,
                  vy: dir.vy,
                  active: true,
                  type: 'EXPLOSION_ITEM_CHILD' // Special type to keep color but prevent re-division
                });
              });
            }

            // Drop chance for all levels
            const dropRoll = Math.random();
            if (dropRoll < 0.02) { // 2% global chance for BURRONES_SHOE in any level
              items.current.push({
                x: e.x + e.width / 2 - 60,
                y: e.y,
                width: 120,
                height: 120,
                speed: 3,
                type: 'BURRONES_SHOE',
                active: true
              });
            }

            // Drop chance restricted per level
            if (currentLevel === 'PARA') {
              const dropRoll = Math.random();
              if (dropRoll < 0.05) { 
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'EXPLOSION_ITEM',
                  active: true
                });
              } else if (dropRoll < 0.15) { 
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'SANDWICH_ITEM',
                  active: true
                });
              }
            } else if (currentLevel === 'PARAIBA') {
              const dropRoll = Math.random();
              if (dropRoll < 0.05) { // 5% chance for ENERGY_ITEM
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'ENERGY_ITEM',
                  active: true
                });
              } else if (dropRoll < 0.08) { // 3% chance for NUMBER_6_ITEM (0.05 to 0.08)
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'NUMBER_6_ITEM',
                  active: true
                });
              }
            } else if (currentLevel === 'HILDEGARD') {
              const dropRoll = Math.random();
              if (dropRoll < 0.05) { // 5% chance for BURRONES_SHOE
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'BURRONES_SHOE',
                  active: true
                });
              } else if (dropRoll < 0.10) { // 5% chance for GASOLINE_CAN
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'GASOLINE_CAN',
                  active: true
                });
              } else if (dropRoll < 0.15 && !repolhoActiveRef.current && Date.now() >= repolhoCooldownUntilRef.current) { // 5% chance for REPOLHO_FILHO (blocked while active or in cooldown)
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'REPOLHO_FILHO',
                  active: true
                });
              }
            } else if (currentLevel === 'ESTICA_VEIA') {
              const dropRoll = Math.random();
              if (dropRoll < 0.05) { // 5% chance for LUCAO_CUBE
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'LUCAO_CUBE' as any,
                  active: true
                });
              } else if (dropRoll < 0.10) { // 5% chance for UMBRELLA_ITEM
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'UMBRELLA_ITEM',
                  active: true
                });
              }
            } else if (currentLevel === 'CASA_DO_GRILO') {
              const dropRoll = Math.random();
              if (dropRoll < 0.05) { // 5% chance for BASS
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'BASS_ITEM',
                  active: true
                });
              } else if (dropRoll < 0.10) { // 5% chance for GUITAR (0.05 to 0.10)
                items.current.push({
                  x: e.x + e.width / 2 - 60,
                  y: e.y,
                  width: 120,
                  height: 120,
                  speed: 3,
                  type: 'GUITAR_ITEM',
                  active: true
                });
              }
            }
          }
        });
      });

      // Rain drops collision with enemies
      rainDrops.current.forEach(drop => {
        if (!drop.active) return;
        enemies.current.forEach(e => {
          if (!e.active) return;
          if (
            drop.x < e.x + e.width &&
            drop.x + drop.width > e.x &&
            drop.y < e.y + e.height &&
            drop.y + drop.height > e.y
          ) {
            drop.active = false;
            e.active = false;
            playSound(hitSound);
            const rainMult = number6ActiveRef.current ? 6 : 1;
            const nightMult = e.isNight ? 3 : 1;
            const finalMult = Math.max(rainMult, nightMult, lucaoScoreMultiplier);
            setScore(prev => prev + (e.type === 'PURPLE' ? 50 : e.type === 'RED' ? 30 : e.type === 'BLUE' ? 20 : 10) * finalMult);
          }
        });
      });
      
      // Cleanup
      bullets.current = bullets.current.filter(b => b.active && b.y > -200 && b.y < canvas.height + 200 && b.x > -200 && b.x < canvas.width + 200);
      enemies.current = enemies.current.filter(e => e.active);
      items.current = items.current.filter(i => i.active);
      
      // Update and cleanup visual explosions
      visualExplosions.current.forEach(exp => {
        if (timestamp - exp.startTime >= exp.duration) {
          exp.active = false;
        }
      });
      visualExplosions.current = visualExplosions.current.filter(exp => exp.active);

      // --- DRAW ---

      // Draw Player
      if (assetsLoaded.current) {
        ctx.drawImage(playerRef.current, playerState.current.x, playerState.current.y, playerState.current.width, playerState.current.height);
        if (powerUpActive || explosionActive) {
          ctx.strokeStyle = explosionActive ? '#ef4444' : '#fbbf24';
          ctx.lineWidth = 4;
          ctx.strokeRect(playerState.current.x, playerState.current.y, playerState.current.width, playerState.current.height);
        }
      } else {
        ctx.fillStyle = 'blue';
        ctx.fillRect(playerState.current.x, playerState.current.y, playerState.current.width, playerState.current.height);
      }

      // Draw Paper Planes (Hildegard level)
      paperPlanes.current.forEach(plane => {
        ctx.save();
        if (assetsLoaded.current) {
          const planeImg = plane.type === 'SLIME_PLANE' ? slimePlaneRef.current : paperPlaneRef.current;
          ctx.drawImage(planeImg, plane.x, plane.y, plane.width, plane.height);
        } else {
          ctx.fillStyle = plane.type === 'SLIME_PLANE' ? '#00ff00' : '#ffffff';
          ctx.fillRect(plane.x, plane.y, plane.width, plane.height);
        }
        ctx.restore();
      });

      // Draw red musical notes (Casa do Grilo level)
      musicalNotes.current.forEach(note => {
        ctx.save();
        ctx.shadowBlur = 16;
        ctx.shadowColor = '#ff2222';
        ctx.fillStyle = '#ff2222';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.font = `bold ${note.height}px serif`;
        ctx.textBaseline = 'top';
        ctx.textAlign = 'left';
        const cx = note.x + note.width / 2;
        const cy = note.y + note.height / 2;
        const text = '♪';
        ctx.translate(cx, cy);
        ctx.rotate(Math.sin(note.y * 0.02) * 0.25);
        ctx.fillText(text, -note.width / 2, -note.height / 2);
        ctx.strokeText(text, -note.width / 2, -note.height / 2);
        ctx.restore();
      });

      // Draw Enemies
      enemies.current.forEach(e => {
        if (assetsLoaded.current) {
          ctx.save();
          // Apply color filter based on type (only if not Casa do Grilo)
          if (currentLevel !== 'CASA_DO_GRILO') {
            if (gasolineActiveRef.current) {
                ctx.filter = 'brightness(0.3)';
            } else {
                if (e.type === 'BLUE') ctx.filter = 'hue-rotate(200deg) brightness(1.2)';
                if (e.type === 'RED') ctx.filter = 'hue-rotate(340deg) brightness(1.2)';
                if (e.type === 'PURPLE') ctx.filter = 'hue-rotate(270deg) brightness(1.2)';
            }
          }
          
          // Decisions for drawing
        const isGrilo = currentLevel === 'CASA_DO_GRILO';
        const isParaiba = currentLevel === 'PARAIBA';
        const isHildegard = currentLevel === 'HILDEGARD';
        const isEsticaVeia = currentLevel === 'ESTICA_VEIA';

        const scaledWidth = e.width * lucaoEnemyScale;
        const scaledHeight = e.height * lucaoEnemyScale;
        const offsetX = (scaledWidth - e.width) / 2;
        const offsetY = (scaledHeight - e.height) / 2;

        if (e.direction === 1) { // Flip if moving right
             ctx.translate(e.x + e.width - offsetX, e.y - offsetY);
             ctx.scale(-1, 1);
             let eImg = enemyRef.current;
             if (isParaiba) eImg = beachEnemyRef.current;
             if (isHildegard) eImg = hildegardEnemyRef.current;
             if (isEsticaVeia) eImg = e.isNight ? esticaVeiaEnemyNightRef.current : esticaVeiaEnemyRef.current;
             
             if (isGrilo) {
               eImg = griloNormalRef.current;
               if (e.type === 'BLUE') eImg = griloBlueRef.current;
               if (e.type === 'RED') eImg = griloRedRef.current;
               if (e.type === 'PURPLE') eImg = griloYellowRef.current;
               if (e.type === 'NORMAL') eImg = griloNormalRef.current;
             }

             ctx.drawImage(eImg, 0, 0, scaledWidth, scaledHeight);
          } else {
             let eImg = enemyRef.current;
             if (isParaiba) eImg = beachEnemyRef.current;
             if (isHildegard) eImg = hildegardEnemyRef.current;
             if (isEsticaVeia) eImg = e.isNight ? esticaVeiaEnemyNightRef.current : esticaVeiaEnemyRef.current;

             if (isGrilo) {
               if (e.type === 'NORMAL') eImg = griloNormalRef.current;
               if (e.type === 'BLUE') eImg = griloBlueRef.current;
               if (e.type === 'RED') eImg = griloRedRef.current;
               if (e.type === 'PURPLE') eImg = griloYellowRef.current;
             }

             ctx.drawImage(eImg, e.x - offsetX, e.y - offsetY, scaledWidth, scaledHeight);
          }
          ctx.restore();
          ctx.filter = 'none';
        } else {
          ctx.fillStyle = e.type === 'PURPLE' ? 'purple' : e.type === 'RED' ? 'red' : e.type === 'BLUE' ? 'blue' : 'green';
          ctx.fillRect(e.x, e.y, e.width, e.height);
        }
      });

      // Draw Items
      items.current.forEach(item => {
          if (assetsLoaded.current) {
            let img = itemRef.current;
            if (item.type === 'EXPLOSION_ITEM') img = explosionItemRef.current;
            if (item.type === 'ENERGY_ITEM') img = energyItemRef.current;
            if (item.type === 'NUMBER_6_ITEM') img = number6BoostRef.current;
            if (item.type === 'BURRONES_SHOE') img = burronesShoeRef.current;
            if (item.type === 'GASOLINE_CAN') img = gasolineCanRef.current;
            if (item.type === 'REPOLHO_FILHO') img = repolhoFilhoRef.current;
            if (item.type === 'UMBRELLA_ITEM') img = umbrellaItemRef.current;
            if (item.type === 'BASS_ITEM') img = bassItemRef.current;
            if (item.type === 'GUITAR_ITEM') img = guitarItemRef.current;
            if ((item.type as string) === 'LUCAO_CUBE') img = lucaoCubeImgRef.current;
            ctx.drawImage(img, item.x, item.y, item.width, item.height);
          } else {
            ctx.fillStyle = item.type === 'EXPLOSION_ITEM' ? 'red' : item.type === 'ENERGY_ITEM' ? 'cyan' : item.type === 'BURRONES_SHOE' ? 'blue' : item.type === 'GASOLINE_CAN' ? 'orange' : item.type === 'REPOLHO_FILHO' ? 'gray' : item.type === 'UMBRELLA_ITEM' ? 'purple' : item.type === 'BASS_ITEM' ? 'brown' : item.type === 'GUITAR_ITEM' ? 'teal' : (item.type as string) === 'LUCAO_CUBE' ? 'magenta' : 'yellow';
            ctx.fillRect(item.x, item.y, item.width, item.height);
          }
      });

      // Draw Visual Explosions
      visualExplosions.current.forEach(exp => {
        const progress = (timestamp - exp.startTime) / exp.duration;
        const scale = 1 + progress * 0.5;
        const alpha = 1 - progress;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        const scaledWidth = exp.width * scale;
        const scaledHeight = exp.height * scale;
        const offsetX = (scaledWidth - exp.width) / 2;
        const offsetY = (scaledHeight - exp.height) / 2;
        
        if (assetsLoaded.current) {
          ctx.drawImage(fireExplosionRef.current, exp.x - offsetX, exp.y - offsetY, scaledWidth, scaledHeight);
        } else {
          ctx.fillStyle = '#ff4500';
          ctx.beginPath();
          ctx.arc(exp.x + exp.width / 2, exp.y + exp.height / 2, scaledWidth / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Draw Troll Popups
      trollPopups.current.forEach(popup => {
        ctx.save();
        const img = popupRefs.current[popup.imgIndex];
        if (img && assetsLoaded.current) {
            ctx.drawImage(img, popup.x, popup.y, popup.width, popup.height);
        } else {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.fillRect(popup.x, popup.y, popup.width, popup.height);
            ctx.strokeStyle = 'red';
            ctx.lineWidth = 2;
            ctx.strokeRect(popup.x, popup.y, popup.width, popup.height);
        }
        ctx.restore();
      });
      
      // Draw Rain Drops
      rainDrops.current.forEach(drop => {
        ctx.save();
        const r = Math.max(drop.width, drop.height) / 2;
        const cx = drop.x + drop.width / 2;
        const cy = drop.y + drop.height / 2;
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#3b82f6';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#3b82f6';
        ctx.fill();
        ctx.restore();
      });

      // Draw Bread Text
      if (showBreadTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = breadTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          const drawX = (canvas.width - targetWidth) / 2;
          const drawY = (canvas.height - targetHeight) / 2;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#ff69b4';
          ctx.drawImage(img, drawX, drawY, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showCanoTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = canoTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          const drawX = (canvas.width - targetWidth) / 2;
          const drawY = (canvas.height - targetHeight) / 2;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#8b4513';
          ctx.drawImage(img, drawX, drawY, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showEnergyTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = energyTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#00ffff';
          ctx.drawImage(img, (canvas.width - targetWidth) / 2, (canvas.height - targetHeight) / 2, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showNumber6TextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = number6TextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#ff0000';
          ctx.drawImage(img, (canvas.width - targetWidth) / 2, (canvas.height - targetHeight) / 2, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showRepolhoTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = repolhoTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#808080';
          ctx.drawImage(img, (canvas.width - targetWidth) / 2, (canvas.height - targetHeight) / 2, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showTenisTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = tenisTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#0000ff';
          ctx.drawImage(img, (canvas.width - targetWidth) / 2, (canvas.height - targetHeight) / 2, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showFuelTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = fuelTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#ffa500';
          ctx.drawImage(img, (canvas.width - targetWidth) / 2, (canvas.height - targetHeight) / 2, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showUmbrellaTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = umbrellaTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#000000';
          ctx.drawImage(img, (canvas.width - targetWidth) / 2, (canvas.height - targetHeight) / 2, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showBassTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = bassTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#ff0000';
          ctx.drawImage(img, (canvas.width - targetWidth) / 2, (canvas.height - targetHeight) / 2, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showGuitarTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = guitarTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#00ffff';
          ctx.drawImage(img, (canvas.width - targetWidth) / 2, (canvas.height - targetHeight) / 2, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      if (showLostLivesTextRef.current) {
        ctx.save();
        if (assetsLoaded.current) {
          const img = lostLivesTextImgRef.current;
          const targetWidth = 800;
          const targetHeight = (img.height / img.width) * targetWidth;
          ctx.shadowBlur = 30;
          ctx.shadowColor = '#ff0000';
          ctx.drawImage(img, (canvas.width - targetWidth) / 2, (canvas.height - targetHeight) / 2, targetWidth, targetHeight);
        }
        ctx.restore();
      }

      // Draw Bullets
      bullets.current.forEach(b => {
        const isPiercing = b.type === 'PET_BULLET' || (b.type as string) === 'BASS_BULLET' || (b.type as string) === 'GUITAR_BULLET';
        if (isPiercing) {
          ctx.save();
          // Add aura for instrument projectiles
          if ((b.type as string) === 'BASS_BULLET') {
            ctx.shadowBlur = 30;
            ctx.shadowColor = '#3b82f6'; // Blue aura
          } else if ((b.type as string) === 'GUITAR_BULLET') {
            ctx.shadowBlur = 30;
            ctx.shadowColor = '#a855f7'; // Purple aura
          }

          if (b.type === 'PET_BULLET') {
            const r = Math.max(b.width, b.height) / 2 || 14;
            const cx = b.x + (b.width || 0) / 2;
            const cy = b.y + (b.height || 0) / 2;
            ctx.shadowBlur = 12;
            ctx.shadowColor = '#ff3333';
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#ff3333';
            ctx.fill();
          } else {
            if (assetsLoaded.current) {
              ctx.drawImage(noteBulletRef.current, b.x, b.y, b.width, b.height);
            } else {
              ctx.fillStyle = b.type === 'BASS_BULLET' ? '#ffffff' : '#ffff00';
              ctx.fillRect(b.x, b.y, b.width, b.height);
            }
          }
          ctx.restore();
        } else if (b.type === 'FIRE_BULLET') {
          if (assetsLoaded.current) {
            ctx.drawImage(fireBulletRef.current, b.x, b.y, b.width, b.height);
          } else {
            ctx.fillStyle = '#ff4500';
            ctx.fillRect(b.x, b.y, b.width, b.height);
          }
        } else if (b.type === 'BASS_BULLET' || b.type === 'GUITAR_BULLET') {
          if (assetsLoaded.current) {
            ctx.drawImage(noteBulletRef.current, b.x, b.y, b.width, b.height);
          } else {
            ctx.fillStyle = b.type === 'BASS_BULLET' ? '#ffffff' : '#ffff00';
            ctx.fillRect(b.x, b.y, b.width, b.height);
          }
        } else if (b.type === 'NUMBER_6_ITEM') {
          ctx.save();
          const r = Math.max(b.width, b.height) / 2;
          const cx = b.x + b.width / 2;
          const cy = b.y + b.height / 2;
          ctx.shadowBlur = 12;
          ctx.shadowColor = '#ff3333';
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = '#ff3333';
          ctx.fill();
          ctx.restore();
        } else if (b.type === 'REPOLHO_HOMING') {
          ctx.save();
          const r = Math.max(b.width, b.height) / 2;
          const cx = b.x + b.width / 2;
          const cy = b.y + b.height / 2;
          ctx.shadowBlur = 20;
          ctx.shadowColor = '#33aaff';
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = '#33aaff';
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = '#e6f5ff';
          ctx.fill();
          ctx.restore();
        } else if (b.type === 'ENEMY_BULLET') {
          ctx.save();
          const r = Math.max(b.width, b.height) / 2;
          const cx = b.x + b.width / 2;
          const cy = b.y + b.height / 2;
          ctx.shadowBlur = 18;
          ctx.shadowColor = '#ff8a00';
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = '#ff8a00';
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = '#ffe4b3';
          ctx.fill();
          ctx.restore();
        } else {
          if ((b.type as string) === 'BASS_BULLET' || (b.type as string) === 'GUITAR_BULLET') {
            // Drawing already handled above
          } else if (b.type === 'ENERGY_ITEM') {
            ctx.save();
            const r = Math.max(b.width, b.height) / 2;
            const cx = b.x + b.width / 2;
            const cy = b.y + b.height / 2;
            ctx.shadowBlur = 12;
            ctx.shadowColor = '#7ad7ff';
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#7ad7ff';
            ctx.fill();
            ctx.restore();
          } else if (b.type === 'EXPLOSION_ITEM' || b.type === 'EXPLOSION_ITEM_CHILD') {
            ctx.save();
            const r = Math.max(b.width, b.height) / 2;
            const cx = b.x + b.width / 2;
            const cy = b.y + b.height / 2;
            ctx.shadowBlur = 12;
            ctx.shadowColor = '#8b4513';
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#8b4513';
            ctx.fill();
            ctx.restore();
          } else if (b.type === 'SANDWICH_ITEM') {
            ctx.save();
            const r = Math.max(b.width, b.height) / 2;
            const cx = b.x + b.width / 2;
            const cy = b.y + b.height / 2;
            ctx.shadowBlur = 12;
            ctx.shadowColor = '#ff69b4';
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#ff69b4';
            ctx.fill();
            ctx.restore();
          } else {
            ctx.save();
            const r = Math.max(b.width, b.height) / 2;
            const cx = b.x + b.width / 2;
            const cy = b.y + b.height / 2;
            ctx.shadowBlur = 12;
            ctx.shadowColor = '#ffff66';
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = '#ffff66';
            ctx.fill();
            ctx.restore();
          }
        }
      });

      // Repolho Filho Fish entity at top center (auxiliary entity while active)
      if (repolhoActiveRef.current && assetsLoaded.current) {
        const fishW = 220;
        const fishH = 220;
        const fishX = canvas.width / 2 - fishW / 2;
        const fishY = 30;
        const cx = canvas.width / 2;
        const cy = fishY + fishH / 2;
        const pulse = 0.6 + Math.sin(timestamp * 0.006) * 0.4;

        // Aura
        ctx.save();
        const auraGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, fishW * 0.7);
        auraGrad.addColorStop(0, `rgba(125, 215, 255, ${0.35 * pulse})`);
        auraGrad.addColorStop(1, 'rgba(125, 215, 255, 0)');
        ctx.fillStyle = auraGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, fishW * 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Fish image - dancing animation
        ctx.save();
        ctx.shadowBlur = 25;
        ctx.shadowColor = '#7ad7ff';
        const danceX = Math.sin(timestamp * 0.005) * 30;
        const danceY = Math.abs(Math.sin(timestamp * 0.012)) * -18;
        const danceRot = Math.sin(timestamp * 0.008) * 0.25;
        const danceScale = 1 + Math.sin(timestamp * 0.012) * 0.08;
        ctx.translate(cx + danceX, cy + danceY);
        ctx.rotate(danceRot);
        ctx.scale(danceScale, danceScale);
        ctx.drawImage(repolhoFishImgRef.current, -fishW / 2, -fishH / 2, fishW, fishH);
        ctx.restore();

      }

      // Energy active: red vignette around the screen edges
      if (energyActiveRef.current) {
        ctx.save();
        const eVig = ctx.createRadialGradient(
          canvas.width / 2, canvas.height / 2, canvas.height * 0.35,
          canvas.width / 2, canvas.height / 2, canvas.height * 0.95
        );
        eVig.addColorStop(0, 'rgba(255,0,0,0)');
        eVig.addColorStop(1, 'rgba(255,0,0,0.45)');
        ctx.fillStyle = eVig;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }

      requestRef.current = requestAnimationFrame(loop);
    };

    requestRef.current = requestAnimationFrame(loop);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState]);

    const clearPowerups = () => {
      setPowerUpActive(false);
      setExplosionActive(false);
      setEnergyActive(false);
      setNumber6Active(false);
      setBurronesActive(false);
      setGasolineActive(false);
      setRepolhoActive(false);
      setUmbrellaActive(false);
      setBassShotsRemaining(0);
      setGuitarActive(false);
      setLucaoSpeedMultiplier(1);
      setLucaoScoreMultiplier(1);
      setLucaoEnemyScale(1);
      setTrollActive(false);
      trollPopups.current = [];
      lastTrollSpawnTime.current = Date.now();
      lastPopupSpawnTime.current = 0;

      if (powerUpTimer.current) clearTimeout(powerUpTimer.current);
      if (explosionTimer.current) clearTimeout(explosionTimer.current);
      if (energyTimer.current) clearTimeout(energyTimer.current);
      if (number6Timer.current) clearTimeout(number6Timer.current);
      if (burronesTimer.current) clearTimeout(burronesTimer.current);
      if (gasolineTimer.current) clearTimeout(gasolineTimer.current);
      if (repolhoTimer.current) clearTimeout(repolhoTimer.current);
      repolhoEndsAtRef.current = 0;
      repolhoRemainingMsRef.current = 0;
      if (repolhoMusic.current) {
        try { repolhoMusic.current.pause(); repolhoMusic.current.currentTime = 0; } catch {}
      }
      if (umbrellaTimer.current) clearTimeout(umbrellaTimer.current);
      if (lucaoTimer.current) clearTimeout(lucaoTimer.current);
      if (guitarTimer.current) clearTimeout(guitarTimer.current);
      
      powerUpTimer.current = null;
      explosionTimer.current = null;
      energyTimer.current = null;
      number6Timer.current = null;
      burronesTimer.current = null;
      gasolineTimer.current = null;
      repolhoTimer.current = null;
      umbrellaTimer.current = null;
      lucaoTimer.current = null;
      guitarTimer.current = null;
    };

    const endGame = () => {
      clearPowerups();
      setGameState('GAMEOVER');
      playSound(gameOverPouSound);
    };

    const resetLevel = () => {
      clearPowerups();
      setLives(5);
      setScore(0);
      enemies.current = [];
      bullets.current = [];
      items.current = [];
      paraParticles.current = [];
      paraibaParticles.current = [];
      hildegardParticles.current = [];
      esticaVeiaParticles.current = [];
      griloParticles.current = [];
      lastSpawnTime.current = 0;
      lastTrollSpawnTime.current = 0; // Restart 90s timer
      playerState.current = { x: gameWidth / 2 - 105, y: gameHeight - 250, width: 210, height: 210, speed: 12, active: true };
    };

    useEffect(() => {
      if (gameState === 'PLAYING') {
        resetLevel();
      }
    }, [currentLevel]);

  useEffect(() => {
    const resize = () => {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const scaleX = screenWidth / gameWidth;
      const scaleY = screenHeight / gameHeight;
      const newScale = Math.min(scaleX, scaleY);
      setScale(newScale);

      if (canvasRef.current) {
        canvasRef.current.width = gameWidth;
        canvasRef.current.height = gameHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const resetGame = () => {
    bullets.current = [];
    enemies.current = [];
    items.current = [];
    paperPlanes.current = [];
    musicalNotes.current = [];
    visualExplosions.current = [];
    setScore(0);
    setLives(5);
    setPowerUpActive(false);
    setExplosionActive(false);
    setEnergyActive(false);
    setPlayerSlowed(false);
    goalReachedRef.current = false;
    paraStartTimeRef.current = 0;
    esticaVeiaStartTimeRef.current = 0;
    repolhoActivatedAtRef.current = 0;
    repolhoCooldownUntilRef.current = 0;
    lastRepolhoShotRef.current = 0;
    if (powerUpTimer.current) clearTimeout(powerUpTimer.current);
    if (explosionTimer.current) clearTimeout(explosionTimer.current);
    if (energyTimer.current) clearTimeout(energyTimer.current);
    if (slowTimer.current) clearTimeout(slowTimer.current);
  };

  const handleGoalComplete = () => {
    setShowGoalReached(false);
    setGameState('MAP');
  };

  const startLevelWithGoal = (level: Level, goal: number) => {
    setFadeOpacity(1);
    setTimeout(() => {
      setGoalPoints(goal);
      const randomImg = bossLoadingImages[Math.floor(Math.random() * bossLoadingImages.length)];
      setBossLoadingImg(randomImg);
      setShowGoalScreen(true);
      setCurrentLevel(level);
      resetGame();
      setFadeOpacity(0);

      setTimeout(() => {
        setFadeOpacity(1);
        setTimeout(() => {
          setShowGoalScreen(false);
          setGameState('PLAYING');
          setFadeOpacity(0);
        }, 500);
      }, 4000);
    }, 500);
  };

  const handleRestart = () => {
    resetGame();
    setGameState('PLAYING');
  };

  const handleScoreSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    
    if (!name) return;

    try {
      await submitScore({ name, score });
      toast({
        title: "Score Saved!",
        description: "Your legacy in the jungle is secured.",
      });
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      setGameState('MENU');
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not save score. Try again.",
      });
    }
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-black overflow-hidden flex items-center justify-center">
      <div 
        className="fixed inset-0 bg-black z-[10000] transition-opacity duration-500 pointer-events-none"
        style={{ opacity: fadeOpacity }}
      />
      
      {showGoalScreen && bossLoadingImg && (
        <div className="fixed inset-0 z-[10001] bg-black animate-in fade-in duration-300" data-testid="level-loading-screen">
          <img src={bossLoadingImg} alt="Carregando..." className="absolute inset-0 w-full h-full object-fill" />
        </div>
      )}

      <audio 
        ref={welcomeMusicRef}
        src="/intro/welcome.mp3"
        loop
        preload="auto"
        onCanPlayThrough={() => setAudioLoaded(true)}
      />

      {/* INTRO SCREEN */}
      {gameState === 'INTRO' && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black">
          {!showIntroMedia ? (
            <div className="text-center">
              <div 
                className="text-white text-4xl animate-pulse font-bold cursor-pointer select-none mb-4" 
                onClick={() => {
                  console.log("Intro text clicked");
                  setShowIntroMedia(true);
                  // Force playback on user interaction
                  const playMedia = () => {
                    // Delay music by 0.7 seconds (0.3s earlier than 1s)
                    setTimeout(() => {
                      welcomeMusicRef.current?.play().catch(e => console.error("Audio play failed:", e));
                    }, 700);
                    introVideoRef.current?.play().catch(e => console.error("Video play failed:", e));
                  };
                  playMedia();
                }}
              >
                Pressione Enter para continuar
              </div>
              <div className="text-white/30 text-sm">
                {!audioLoaded ? "Carregando música..." : "Pronto para iniciar"}
              </div>
            </div>
          ) : (
            <video
              ref={introVideoRef}
              src="/intro/intro.mp4"
              className="w-full h-full object-contain"
              autoPlay
              muted={false}
              playsInline
              preload="auto"
              onCanPlayThrough={() => {
                setVideoLoaded(true);
                introVideoRef.current?.play().catch(e => console.error("Video onCanPlayThrough failed:", e));
              }}
              onEnded={() => setGameState('MENU')}
              onError={(e) => console.error("Video error event:", e)}
            />
          )}
        </div>
      )}

      <div 
        style={{ 
          width: `${gameWidth}px`, 
          height: `${gameHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          flexShrink: 0
        }}
        className="relative shadow-2xl overflow-hidden"
      >
        {/* Canvas Layer */}
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />

      {/* HUD Layer (Only visible when playing) */}
      {gameState === 'PLAYING' && (
        <div className="absolute top-0 left-0 w-full p-10 flex justify-between items-start pointer-events-none">
          <div className="flex flex-col gap-1">
            <span className="text-white font-display text-5xl tracking-wider game-ui-text drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">SCORE</span>
            <span className="text-8xl font-bold text-yellow-400 game-ui-text drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{score}</span>
          </div>
          <div className="flex flex-col gap-4 items-end">
            <button 
              data-testid="button-pause"
              onClick={() => setGameState('PAUSED')}
              className="pointer-events-auto bg-slate-700 hover:bg-slate-600 text-white font-display text-3xl w-16 h-16 rounded-full border-4 border-slate-900 shadow-[0_6px_0_rgb(15,23,42),0_0_20px_rgba(100,116,139,0.5)] hover:shadow-[0_3px_0_rgb(15,23,42),0_0_30px_rgba(100,116,139,0.7)] hover:translate-y-[3px] transition-all duration-150 flex items-center justify-center"
            >
              ⏸
            </button>
             <div className="flex flex-col gap-1 items-end">
               <span className="text-white font-display text-5xl tracking-wider game-ui-text drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">LIVES</span>
               <div className="flex gap-4">
                  {Array.from({ length: Math.max(0, lives) }).map((_, i) => (
                    <img key={i} src={lifeImgSrc} alt="Life" className="w-28 h-28 object-contain drop-shadow-lg animate-pulse" data-testid={`img-life-${i}`} />
                  ))}
               </div>
             </div>
          </div>
        </div>
      )}

      {/* MENU OVERLAY */}
      {gameState === 'MENU' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 animate-in fade-in duration-300">
          {/* Background Layer */}
          <img 
            src="/assets/menu_bg.png" 
            className="absolute inset-0 w-full h-full object-cover" 
            alt="Menu Background"
          />
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/30" />
          
          {/* Content Container */}
          <div className="relative z-20 w-full h-full flex flex-col items-center justify-end pb-20">
            {/* Play Button */}
            <button
              data-testid="button-play"
              onClick={() => setGameState('MAP')}
              className="mb-12 bg-green-600 hover:bg-green-500 text-white font-display text-6xl px-16 py-8 rounded-full border-4 border-green-900 shadow-[0_8px_0_rgb(20,83,45),0_0_30px_rgba(34,197,94,0.6)] hover:shadow-[0_4px_0_rgb(20,83,45),0_0_50px_rgba(34,197,94,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest"
            >
              JOGAR
            </button>

            {/* Secondary Menu Buttons Row */}
            <div className="flex items-center gap-8">
              {/* Leaderboard */}
              <button
                data-testid="button-leaderboard"
                onClick={() => setShowMenuLeaderboard(true)}
                className="group flex flex-col items-center gap-2 hover:scale-110 active:scale-95 transition-all duration-200"
              >
                <div className="w-20 h-20 rounded-2xl bg-yellow-500/90 border-4 border-yellow-300 shadow-[0_6px_0_rgba(133,77,14,0.8)] group-hover:shadow-[0_3px_0_rgba(133,77,14,0.8)] group-hover:translate-y-[3px] transition-all flex items-center justify-center backdrop-blur-sm">
                  <span className="text-4xl">🏆</span>
                </div>
                <span className="text-white font-bold text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,1)] tracking-wide">PLACAR</span>
              </button>

              {/* Achievements */}
              <button
                data-testid="button-achievements"
                onClick={() => setShowMenuAchievements(true)}
                className="group flex flex-col items-center gap-2 hover:scale-110 active:scale-95 transition-all duration-200"
              >
                <div className="w-20 h-20 rounded-2xl bg-purple-600/90 border-4 border-purple-300 shadow-[0_6px_0_rgba(88,28,135,0.8)] group-hover:shadow-[0_3px_0_rgba(88,28,135,0.8)] group-hover:translate-y-[3px] transition-all flex items-center justify-center backdrop-blur-sm">
                  <span className="text-4xl">🎖️</span>
                </div>
                <span className="text-white font-bold text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,1)] tracking-wide">CONQUISTAS</span>
              </button>

              {/* Settings */}
              <button
                data-testid="button-settings"
                onClick={() => setShowMenuSettings(true)}
                className="group flex flex-col items-center gap-2 hover:scale-110 active:scale-95 transition-all duration-200"
              >
                <div className="w-20 h-20 rounded-2xl bg-slate-600/90 border-4 border-slate-400 shadow-[0_6px_0_rgba(30,41,59,0.8)] group-hover:shadow-[0_3px_0_rgba(30,41,59,0.8)] group-hover:translate-y-[3px] transition-all flex items-center justify-center backdrop-blur-sm">
                  <span className="text-4xl">⚙️</span>
                </div>
                <span className="text-white font-bold text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,1)] tracking-wide">CONFIG</span>
              </button>

              {/* Credits */}
              <button
                data-testid="button-credits"
                onClick={() => setShowMenuCredits(true)}
                className="group flex flex-col items-center gap-2 hover:scale-110 active:scale-95 transition-all duration-200"
              >
                <div className="w-20 h-20 rounded-2xl bg-cyan-600/90 border-4 border-cyan-300 shadow-[0_6px_0_rgba(21,94,117,0.8)] group-hover:shadow-[0_3px_0_rgba(21,94,117,0.8)] group-hover:translate-y-[3px] transition-all flex items-center justify-center backdrop-blur-sm">
                  <span className="text-4xl">📜</span>
                </div>
                <span className="text-white font-bold text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,1)] tracking-wide">CRÉDITOS</span>
              </button>
            </div>
          </div>

          {/* ---- SETTINGS MODAL ---- */}
          {showMenuSettings && (
            <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
              <div className="bg-slate-900 border-4 border-slate-500 rounded-3xl shadow-2xl p-10 w-[700px] max-w-full flex flex-col gap-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-5xl font-bold text-white tracking-widest flex items-center gap-3">⚙️ CONFIGURAÇÕES</h2>
                  <button onClick={() => setShowMenuSettings(false)} className="text-white/60 hover:text-white text-5xl transition-colors leading-none">✕</button>
                </div>
                <div className="flex flex-col gap-5">
                  {/* Music mute toggle */}
                  <div className="flex items-center justify-between bg-slate-800 rounded-2xl px-6 py-5 border-2 border-slate-600">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-yellow-300">🎵 Música</span>
                      <span className="text-lg text-slate-400">{musicMuted ? 'Silenciado' : 'Ativado'}</span>
                    </div>
                    <button
                      data-testid="button-toggle-music"
                      onClick={() => {
                        const next = !musicMuted;
                        setMusicMuted(next);
                        localStorage.setItem('musicMuted', String(next));
                      }}
                      className={`w-24 h-12 rounded-full border-4 transition-all duration-200 font-bold text-lg flex items-center justify-center gap-2 ${musicMuted ? 'bg-red-700 border-red-500 text-white' : 'bg-green-600 border-green-400 text-white'}`}
                    >
                      {musicMuted ? '🔇 OFF' : '🎵 ON'}
                    </button>
                  </div>
                  {/* SFX mute toggle */}
                  <div className="flex items-center justify-between bg-slate-800 rounded-2xl px-6 py-5 border-2 border-slate-600">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-green-300">🔊 Efeitos Sonoros</span>
                      <span className="text-lg text-slate-400">{sfxMuted ? 'Silenciado' : 'Ativado'}</span>
                    </div>
                    <button
                      data-testid="button-toggle-sfx"
                      onClick={() => {
                        const next = !sfxMuted;
                        setSfxMuted(next);
                        sfxMutedRef.current = next;
                        localStorage.setItem('sfxMuted', String(next));
                      }}
                      className={`w-24 h-12 rounded-full border-4 transition-all duration-200 font-bold text-lg flex items-center justify-center gap-2 ${sfxMuted ? 'bg-red-700 border-red-500 text-white' : 'bg-green-600 border-green-400 text-white'}`}
                    >
                      {sfxMuted ? '🔇 OFF' : '🔊 ON'}
                    </button>
                  </div>
                  <div className="border-t border-slate-600 pt-5 flex flex-col gap-3">
                    <span className="text-2xl text-slate-300 font-bold">🎮 Controles</span>
                    <div className="grid grid-cols-2 gap-3 text-xl text-slate-400">
                      <span className="bg-slate-800 rounded-xl px-4 py-2"><kbd className="text-white font-bold">W A S D</kbd> — Mover</span>
                      <span className="bg-slate-800 rounded-xl px-4 py-2"><kbd className="text-white font-bold">Espaço</kbd> — Atirar</span>
                      <span className="bg-slate-800 rounded-xl px-4 py-2"><kbd className="text-white font-bold">P</kbd> — Pausar</span>
                      <span className="bg-slate-800 rounded-xl px-4 py-2"><kbd className="text-white font-bold">ESC</kbd> — Menu</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowMenuSettings(false)}
                  className="mt-2 bg-slate-600 hover:bg-slate-500 text-white font-bold text-2xl py-4 rounded-2xl border-b-4 border-slate-800 transition-all active:translate-y-1 active:border-b-0"
                >
                  FECHAR
                </button>
              </div>
            </div>
          )}

          {/* ---- ACHIEVEMENTS MODAL ---- */}
          {showMenuAchievements && (
            <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
              <div className="bg-slate-900 border-4 border-purple-500 rounded-3xl shadow-2xl p-10 w-[750px] max-w-full flex flex-col gap-6 max-h-[85%] overflow-y-auto">
                <div className="flex items-center justify-between">
                  <h2 className="text-5xl font-bold text-white tracking-widest flex items-center gap-3">🎖️ CONQUISTAS</h2>
                  <button onClick={() => setShowMenuAchievements(false)} className="text-white/60 hover:text-white text-5xl transition-colors leading-none">✕</button>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { id: 'PARA', icon: '🐊', title: 'Filho do Pará', desc: 'Complete a fase Pará', unlocked: completedLevels.includes('PARA') },
                    { id: 'PARAIBA', icon: '🏖️', title: 'Bora Bora Paraíba', desc: 'Complete a fase Paraíba', unlocked: completedLevels.includes('PARAIBA') },
                    { id: 'HILDEGARD', icon: '🏫', title: 'Aluno Exemplar', desc: 'Complete a fase Hildegard', unlocked: completedLevels.includes('HILDEGARD') },
                    { id: 'ESTICA_VEIA', icon: '👵', title: 'Sobrevivente', desc: 'Complete a fase Estica Véia', unlocked: completedLevels.includes('ESTICA_VEIA') },
                    { id: 'CASA_DO_GRILO', icon: '🦗', title: 'Casa do Grilo', desc: 'Complete a fase Casa do Grilo', unlocked: completedLevels.includes('CASA_DO_GRILO') },
                    { id: 'ALL', icon: '🌟', title: 'Lendário', desc: 'Complete todas as fases', unlocked: completedLevels.length >= 5 },
                  ].map(ach => (
                    <div key={ach.id} className={`flex items-center gap-5 rounded-2xl px-6 py-4 border-2 transition-all ${ach.unlocked ? 'bg-purple-900/60 border-purple-400' : 'bg-slate-800/50 border-slate-600 opacity-50'}`}>
                      <span className={`text-5xl ${ach.unlocked ? '' : 'grayscale'}`}>{ach.icon}</span>
                      <div className="flex flex-col">
                        <span className={`text-2xl font-bold ${ach.unlocked ? 'text-yellow-300' : 'text-slate-400'}`}>{ach.title}</span>
                        <span className="text-lg text-slate-400">{ach.desc}</span>
                      </div>
                      <div className="ml-auto text-3xl">{ach.unlocked ? '✅' : '🔒'}</div>
                    </div>
                  ))}
                </div>
                <div className="text-center text-slate-400 text-xl pt-2">
                  {completedLevels.length} / 5 fases completadas
                </div>
                <button
                  onClick={() => setShowMenuAchievements(false)}
                  className="bg-purple-700 hover:bg-purple-600 text-white font-bold text-2xl py-4 rounded-2xl border-b-4 border-purple-900 transition-all active:translate-y-1 active:border-b-0"
                >
                  FECHAR
                </button>
              </div>
            </div>
          )}

          {/* ---- LEADERBOARD MODAL ---- */}
          {showMenuLeaderboard && (
            <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
              <div className="bg-slate-900 border-4 border-yellow-500 rounded-3xl shadow-2xl p-10 w-[700px] max-w-full flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-5xl font-bold text-white tracking-widest flex items-center gap-3">🏆 PLACAR</h2>
                  <button onClick={() => setShowMenuLeaderboard(false)} className="text-white/60 hover:text-white text-5xl transition-colors leading-none">✕</button>
                </div>
                {highScores.length === 0 ? (
                  <div className="flex flex-col items-center gap-4 py-8">
                    <span className="text-6xl">🎮</span>
                    <p className="text-2xl text-slate-400 text-center">Nenhuma pontuação ainda.<br/>Jogue e bata um recorde!</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {highScores.slice(0, 8).map((entry, i) => (
                      <div key={i} className={`flex items-center gap-4 rounded-2xl px-6 py-3 border-2 ${i === 0 ? 'bg-yellow-900/40 border-yellow-400' : i === 1 ? 'bg-slate-700/40 border-slate-400' : i === 2 ? 'bg-orange-900/30 border-orange-500' : 'bg-slate-800/50 border-slate-600'}`}>
                        <span className="text-3xl font-bold text-white w-10 text-center">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}</span>
                        <span className="text-2xl text-slate-300 flex-1">{entry.level}</span>
                        <span className="text-3xl font-bold text-yellow-400">{entry.score.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                )}
                <button
                  onClick={() => setShowMenuLeaderboard(false)}
                  className="bg-yellow-600 hover:bg-yellow-500 text-white font-bold text-2xl py-4 rounded-2xl border-b-4 border-yellow-900 transition-all active:translate-y-1 active:border-b-0"
                >
                  FECHAR
                </button>
              </div>
            </div>
          )}

          {/* ---- CREDITS MODAL ---- */}
          {showMenuCredits && (
            <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
              <div className="bg-slate-900 border-4 border-cyan-500 rounded-3xl shadow-2xl p-10 w-[700px] max-w-full flex flex-col gap-6 max-h-[85%] overflow-y-auto">
                <div className="flex items-center justify-between">
                  <h2 className="text-5xl font-bold text-white tracking-widest flex items-center gap-3">📜 CRÉDITOS</h2>
                  <button onClick={() => setShowMenuCredits(false)} className="text-white/60 hover:text-white text-5xl transition-colors leading-none">✕</button>
                </div>
                <div className="flex flex-col gap-5 text-center">
                  <div className="bg-slate-800/60 rounded-2xl px-6 py-5 border border-slate-600">
                    <div className="text-3xl font-bold text-cyan-300 mb-2">🎮 Desenvolvimento</div>
                    <div className="text-2xl text-white font-semibold">Gustavo</div>
                  </div>
                  <div className="bg-slate-800/60 rounded-2xl px-6 py-5 border border-slate-600">
                    <div className="text-3xl font-bold text-yellow-300 mb-2">🎨 Arte & Design</div>
                    <div className="text-2xl text-white font-semibold">João Vitor</div>
                  </div>
                  <div className="bg-slate-800/60 rounded-2xl px-6 py-5 border border-slate-600">
                    <div className="text-3xl font-bold text-green-300 mb-2">🎵 Música & Sons</div>
                    <div className="text-2xl text-white font-semibold">Gustavo &amp; João Vitor</div>
                  </div>
                  <div className="bg-slate-800/60 rounded-2xl px-6 py-5 border border-slate-600">
                    <div className="text-3xl font-bold text-purple-300 mb-2">🗺️ Fases</div>
                    <div className="text-xl text-slate-300">Pará · Paraíba · Hildegard · Estica Véia · Casa do Grilo</div>
                  </div>
                  <div className="bg-slate-800/60 rounded-2xl px-6 py-4 border border-slate-600 text-slate-400 text-xl">
                    Feito com ❤️ no Brasil
                  </div>
                </div>
                <button
                  onClick={() => setShowMenuCredits(false)}
                  className="bg-cyan-700 hover:bg-cyan-600 text-white font-bold text-2xl py-4 rounded-2xl border-b-4 border-cyan-900 transition-all active:translate-y-1 active:border-b-0"
                >
                  FECHAR
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MAP OVERLAY */}
      {gameState === 'MAP' && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md z-[50] animate-in fade-in duration-300">
          {/* Back to Menu Button */}
          <button
            data-testid="button-back-menu"
            onClick={() => setGameState('MENU')}
            className="absolute top-8 left-8 z-[1000] bg-red-600 hover:bg-red-500 text-white font-display text-3xl px-8 py-5 rounded-full border-4 border-red-900 shadow-[0_8px_0_rgb(127,29,29),0_0_30px_rgba(220,38,38,0.6)] hover:shadow-[0_4px_0_rgb(127,29,29),0_0_50px_rgba(220,38,38,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest"
          >
            ← VOLTAR
          </button>

          <div className="relative w-full h-full overflow-hidden">
            <img src={mapImgSrc} alt="Jungle Map" className="w-full h-full object-cover" />
            
            <div className="absolute inset-0 flex flex-col items-center">
              <h2 className="text-5xl font-display text-white drop-shadow-lg mt-10">SELECIONE A FASE</h2>
              
              {/* Pará Level Button - Positioned over the river area */}
              <div className="absolute top-[25%] left-[15%] flex flex-col items-center gap-2">
                <Button
                  onClick={() => startLevelWithGoal('PARA', 0)}
                  disabled={false}
                  className="bg-green-600 hover:bg-green-500 text-white font-display text-4xl px-14 py-10 rounded-full border-4 border-green-900 shadow-[0_8px_0_rgb(20,83,45),0_0_30px_rgba(34,197,94,0.6)] hover:shadow-[0_4px_0_rgb(20,83,45),0_0_50px_rgba(34,197,94,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest"
                >
                  PARÁ
                </Button>
              </div>

              {/* Paraíba Level Button - Positioned over the beach area */}
              <div className="absolute bottom-[10%] left-[45%] flex flex-col items-center gap-2">
                <Button
                  onClick={() => startLevelWithGoal('PARAIBA', 0)}
                  disabled={false}
                  className="bg-green-600 hover:bg-green-500 text-white font-display text-4xl px-14 py-10 rounded-full border-4 border-green-900 shadow-[0_8px_0_rgb(20,83,45),0_0_30px_rgba(34,197,94,0.6)] hover:shadow-[0_4px_0_rgb(20,83,45),0_0_50px_rgba(34,197,94,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest"
                >
                  PARAÍBA
                </Button>
              </div>

              {/* Hildegard Level Button - Positioned near the school building */}
              <div className="absolute top-[22%] right-[30%] flex flex-col items-center gap-2">
                <Button
                  onClick={() => startLevelWithGoal('HILDEGARD', 0)}
                  disabled={false}
                  className="bg-green-600 hover:bg-green-500 text-white font-display text-4xl px-14 py-10 rounded-full border-4 border-green-900 shadow-[0_8px_0_rgb(20,83,45),0_0_30px_rgba(34,197,94,0.6)] hover:shadow-[0_4px_0_rgb(20,83,45),0_0_50px_rgba(34,197,94,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest"
                >
                  HILDEGARD
                </Button>
              </div>

              {/* Estica Veia Level Button - Positioned over the playground area */}
              <div className="absolute top-[40%] right-[10%] flex flex-col items-center gap-2">
                <Button
                  onClick={() => startLevelWithGoal('ESTICA_VEIA', 0)}
                  disabled={false}
                  className="bg-green-600 hover:bg-green-500 text-white font-display text-4xl px-14 py-10 rounded-full border-4 border-green-900 shadow-[0_8px_0_rgb(20,83,45),0_0_30px_rgba(34,197,94,0.6)] hover:shadow-[0_4px_0_rgb(20,83,45),0_0_50px_rgba(34,197,94,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest"
                >
                  ESTICA VÉIA
                </Button>
              </div>

              {/* Casa do Grilo Level Button - Bottom left white house area */}
              <div className="absolute bottom-[20%] left-[15%] flex flex-col items-center gap-2">
                <Button
                  onClick={() => startLevelWithGoal('CASA_DO_GRILO', 0)}
                  disabled={false}
                  className="bg-green-600 hover:bg-green-500 text-white font-display text-4xl px-14 py-10 rounded-full border-4 border-green-900 shadow-[0_8px_0_rgb(20,83,45),0_0_30px_rgba(34,197,94,0.6)] hover:shadow-[0_4px_0_rgb(20,83,45),0_0_50px_rgba(34,197,94,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest"
                >
                  CASA DO GRILO
                </Button>
              </div>

              {/* Boss Fight Level Button (Bottom Right Cave area) */}
              <div className="absolute bottom-[15%] right-[10%] flex flex-col items-center gap-2 z-[1001]">
                <button
                  onClick={() => {
                    const randomImg = bossLoadingImages[Math.floor(Math.random() * bossLoadingImages.length)];
                    setBossLoadingImg(randomImg);
                    setGameState('BOSS_LOADING');
                    setTimeout(() => {
                      setGameState(prev => prev === 'BOSS_LOADING' ? 'BOSS_CUTSCENE' : prev);
                    }, 6000);
                  }}
                  className="group relative bg-red-900 hover:bg-red-800 text-white font-display text-4xl px-14 py-10 rounded-full border-4 border-red-600 uppercase tracking-widest shadow-[0_8px_0_rgb(127,29,29),0_0_30px_rgba(220,38,38,0.7)] hover:shadow-[0_4px_0_rgb(127,29,29),0_0_50px_rgba(220,38,38,0.9)] hover:translate-y-[4px] transition-all duration-150 animate-pulse"
                  data-testid="button-level-boss"
                  style={{ animationDuration: '2s' }}
                >
                  💀 BOSS
                </button>
                <span className="text-red-400 font-bold text-2xl drop-shadow-lg animate-pulse" style={{ animationDuration: '1.5s' }}>FASE FINAL</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PAUSE OVERLAY */}
      {gameState === 'PAUSED' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/90 z-[5000] animate-in fade-in duration-200">
          <div className="flex flex-col gap-10 items-center justify-center">
            <h2 className="text-white font-display text-7xl tracking-[0.3em] mb-2">PAUSADO</h2>

            <button
              data-testid="button-continue"
              onClick={() => setGameState('PLAYING')}
              className="bg-green-600 hover:bg-green-500 text-white font-display text-5xl px-14 py-7 rounded-full border-4 border-green-900 shadow-[0_8px_0_rgb(20,83,45),0_0_30px_rgba(34,197,94,0.6)] hover:shadow-[0_4px_0_rgb(20,83,45),0_0_50px_rgba(34,197,94,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest w-[400px]"
            >
              CONTINUAR
            </button>

            <button
              data-testid="button-back-map"
              onClick={() => setGameState('MAP')}
              className="bg-red-600 hover:bg-red-500 text-white font-display text-5xl px-14 py-7 rounded-full border-4 border-red-900 shadow-[0_8px_0_rgb(127,29,29),0_0_30px_rgba(220,38,38,0.6)] hover:shadow-[0_4px_0_rgb(127,29,29),0_0_50px_rgba(220,38,38,0.8)] hover:translate-y-[4px] transition-all duration-150 uppercase tracking-widest w-[400px]"
            >
              SAIR
            </button>
          </div>
        </div>
      )}

      {/* BOSS FIGHT OVERLAY (mounted during loading/cutscene too so assets preload) */}
      {(gameState === 'BOSS_FIGHT' || gameState === 'BOSS_LOADING' || gameState === 'BOSS_CUTSCENE') && (
        <BossFightCanvas
          onComplete={(_won, _score) => {
            const randomImg = bossLoadingImages[Math.floor(Math.random() * bossLoadingImages.length)];
            setBossLoadingImg(randomImg);
            setGameState('BOSS_EXIT_LOADING');
            setTimeout(() => {
              setGameState(prev => prev === 'BOSS_EXIT_LOADING' ? 'MAP' : prev);
            }, 4000);
          }}
          onBack={() => setGameState('MAP')}
          paused={gameState === 'BOSS_LOADING' || gameState === 'BOSS_CUTSCENE'}
        />
      )}

      {/* BLACK CURTAIN OVER BOSS FIGHT (under loading/cutscene/exit); fades out when fight begins */}
      {(gameState === 'BOSS_LOADING' || gameState === 'BOSS_CUTSCENE' || gameState === 'BOSS_FIGHT' || gameState === 'BOSS_EXIT_LOADING') && (
        <div
          className={`absolute inset-0 bg-black z-[8500] pointer-events-none transition-opacity ease-in-out ${
            gameState === 'BOSS_FIGHT' ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ transitionDuration: gameState === 'BOSS_FIGHT' ? '1200ms' : '0ms' }}
          data-testid="boss-curtain"
        />
      )}

      {/* BOSS LOADING SCREEN (entry and exit) */}
      {(gameState === 'BOSS_LOADING' || gameState === 'BOSS_EXIT_LOADING') && bossLoadingImg && (
        <div className="absolute inset-0 bg-black z-[9000] animate-in fade-in duration-300" data-testid="boss-loading-screen">
          <img src={bossLoadingImg} alt="Carregando..." className="absolute inset-0 w-full h-full object-fill" />
        </div>
      )}

      {/* BOSS CUTSCENE SCREEN */}
      {gameState === 'BOSS_CUTSCENE' && (
        <div className="absolute inset-0 bg-black z-[9000]" data-testid="boss-cutscene-screen">
          <video
            src={bossCutsceneVideoSrc}
            autoPlay
            playsInline
            controls={false}
            onEnded={() => setGameState(prev => prev === 'BOSS_CUTSCENE' ? 'BOSS_FIGHT' : prev)}
            onError={() => setGameState(prev => prev === 'BOSS_CUTSCENE' ? 'BOSS_FIGHT' : prev)}
            onPlaying={(e) => {
              const video = e.currentTarget as HTMLVideoElement;
              video.style.opacity = '1';
              if (!bossCutsceneVideoCtxRef.current) {
                try {
                  const Ctx: typeof AudioContext = (window as any).AudioContext || (window as any).webkitAudioContext;
                  const ctx = new Ctx();
                  const src = ctx.createMediaElementSource(video);
                  const gain = ctx.createGain();
                  gain.gain.value = 7;
                  src.connect(gain).connect(ctx.destination);
                  bossCutsceneVideoCtxRef.current = ctx;
                } catch {}
              } else {
                try { bossCutsceneVideoCtxRef.current.resume(); } catch {}
              }
            }}
            style={{ opacity: 0, transition: 'opacity 1200ms ease-in' }}
            className="absolute inset-0 w-full h-full object-contain bg-black"
            data-testid="video-boss-cutscene"
          />
          <button
            onClick={() => setGameState(prev => prev === 'BOSS_CUTSCENE' ? 'BOSS_FIGHT' : prev)}
            className="absolute bottom-6 right-6 bg-black/70 hover:bg-black/90 text-white text-sm font-bold px-4 py-2 rounded-md border border-white/30 uppercase tracking-wider z-[9001]"
            data-testid="button-skip-cutscene"
          >
            Pular ▶
          </button>
        </div>
      )}

      {/* GAME OVER OVERLAY */}
      {gameState === 'GAMEOVER' && (
        <div
          onClick={() => setGameState('MAP')}
          className="absolute inset-0 flex flex-col items-center justify-center bg-black z-[9999] animate-in fade-in duration-500 overflow-hidden cursor-pointer"
          data-testid="overlay-gameover">
          <img
            src={gameOverImgSrc}
            alt="Game Over"
            className="max-w-[80%] max-h-[60%] object-contain animate-pulse"
            style={{ filter: 'drop-shadow(0 0 35px #ff0000) drop-shadow(0 0 70px #ff0000) drop-shadow(0 0 105px #ff0000)' }}
            data-testid="img-gameover"
          />

          <div className="flex flex-col items-center gap-5 relative z-[10000] mt-8">
            <div className="text-3xl text-white font-bold text-center drop-shadow-lg" data-testid="text-final-score">
              Final Score: <span className="text-yellow-400">{score}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
);
}
