import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Download,
  Film,
  Image as ImageIcon,
  FileJson,
  Upload,
  Save,
  CopyPlus,
  AlertCircle,
} from 'lucide-react';
import { Lang, VideoProject, VideoScene } from '../types/portfolio';
import { INITIAL_VIDEO_PROJECTS } from '../data/demosData';

interface VideoStudioDemoProps {
  lang: Lang;
}

const VIDEO_STORAGE_KEY = 'ruzgar_demo_video_projects_v1';

export const VideoStudioDemo: React.FC<VideoStudioDemoProps> = ({ lang }) => {
  const [projects, setProjects] = useState<VideoProject[]>(INITIAL_VIDEO_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>(INITIAL_VIDEO_PROJECTS[0].id);
  const [selectedSceneIdx, setSelectedSceneIdx] = useState<number>(0);

  // Playback & Export state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageCacheRef = useRef<Record<string, HTMLImageElement>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(VIDEO_STORAGE_KEY);
      if (saved) {
        const parsed: VideoProject[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects(parsed);
          setActiveProjectId(parsed[0].id);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const activeProject =
    projects.find((p) => p.id === activeProjectId) || projects[0];
  const safeSceneIdx = Math.min(selectedSceneIdx, Math.max(0, activeProject.scenes.length - 1));
  const currentScene = activeProject.scenes[safeSceneIdx];

  const totalDuration = activeProject.scenes.reduce((sum, s) => sum + s.durationSec, 0);

  const updateActiveProject = (updater: (proj: VideoProject) => VideoProject) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === activeProject.id ? updater(p) : p))
    );
  };

  const updateScene = (patch: Partial<VideoScene>) => {
    updateActiveProject((proj) => ({
      ...proj,
      scenes: proj.scenes.map((sc, idx) => (idx === safeSceneIdx ? { ...sc, ...patch } : sc)),
    }));
  };

  // Preload uploaded scene images
  useEffect(() => {
    activeProject.scenes.forEach((sc) => {
      if (sc.imageDataUrl && !imageCacheRef.current[sc.id]) {
        const img = new Image();
        img.src = sc.imageDataUrl;
        imageCacheRef.current[sc.id] = img;
      }
    });
  }, [activeProject]);

  // Canvas Dimensions by Aspect Ratio
  const getCanvasDimensions = (ratio: VideoProject['ratio']) => {
    if (ratio === '9:16') return { width: 540, height: 960 };
    if (ratio === '1:1') return { width: 720, height: 720 };
    return { width: 960, height: 540 };
  };

  // Render exact frame at time tSec
  const drawFrameAtTime = useCallback(
    (tSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const { width, height } = canvas;

      // Determine active scene at tSec
      let elapsed = 0;
      let targetScene = activeProject.scenes[0];
      let localProgress = 0;

      for (const sc of activeProject.scenes) {
        if (tSec >= elapsed && tSec <= elapsed + sc.durationSec) {
          targetScene = sc;
          localProgress = Math.min(1, Math.max(0, (tSec - elapsed) / sc.durationSec));
          break;
        }
        elapsed += sc.durationSec;
      }

      if (!targetScene) return;

      // Background
      ctx.fillStyle = targetScene.bgColor;
      ctx.fillRect(0, 0, width, height);

      // Optional uploaded background image
      const cachedImg = targetScene.imageDataUrl ? imageCacheRef.current[targetScene.id] : undefined;
      if (cachedImg && cachedImg.complete && cachedImg.naturalWidth > 0) {
        ctx.save();
        ctx.globalAlpha = 0.38;
        ctx.drawImage(cachedImg, 0, 0, width, height);
        ctx.restore();
      }

      // Subtle architectural grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      const step = 48;
      for (let gx = 0; gx < width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }

      // Animation transform
      let scale = 1;
      let offsetY = 0;
      let offsetX = 0;

      if (targetScene.animation === 'zoom-in') {
        scale = 0.94 + localProgress * 0.08;
      } else if (targetScene.animation === 'slide-up') {
        offsetY = (1 - Math.min(1, localProgress * 2.2)) * 36;
      } else if (targetScene.animation === 'pulse') {
        scale = 1 + Math.sin(localProgress * Math.PI * 2) * 0.03;
      } else if (targetScene.animation === 'pan-left') {
        offsetX = (0.5 - localProgress) * 32;
      }

      ctx.save();
      ctx.translate(width / 2 + offsetX, height / 2 + offsetY);
      ctx.scale(scale, scale);

      // Top Accent Pill
      const badgeText = targetScene.metricBadge || 'RUZGAR DEV STUDIO';
      ctx.font = '700 18px "JetBrains Mono", monospace';
      const badgeW = Math.min(width - 80, ctx.measureText(badgeText).width + 36);
      ctx.fillStyle = targetScene.accentColor;
      ctx.beginPath();
      ctx.roundRect(-badgeW / 2, -135, badgeW, 38, 19);
      ctx.fill();

      ctx.fillStyle = '#060B16';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, 0, -116, width - 100);

      // Main Headline (Word-wrapped)
      ctx.fillStyle = '#FFFFFF';
      const titleFontSize = activeProject.ratio === '9:16' ? 38 : 44;
      ctx.font = `800 ${titleFontSize}px Inter, system-ui, sans-serif`;
      const words = targetScene.title.split(' ');
      const lines: string[] = [];
      let line = '';
      const maxTextW = width - 96;

      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxTextW && line) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);

      lines.slice(0, 3).forEach((ln, idx) => {
        ctx.fillText(ln, 0, -25 + idx * (titleFontSize + 10), maxTextW);
      });

      // Subtitle / Caption Bar
      ctx.fillStyle = 'rgba(226, 232, 240, 0.92)';
      ctx.font = '500 22px Inter, system-ui, sans-serif';
      ctx.fillText(targetScene.subtitle, 0, 125, maxTextW);

      ctx.restore();

      // Timeline Progress Bar at Bottom
      const progressRatio = totalDuration > 0 ? Math.min(1, tSec / totalDuration) : 0;
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(0, height - 10, width, 10);
      ctx.fillStyle = targetScene.accentColor;
      ctx.fillRect(0, height - 10, width * progressRatio, 10);
    },
    [activeProject, totalDuration]
  );

  // Redraw when editing or scrubbing
  useEffect(() => {
    drawFrameAtTime(currentTime);
  }, [drawFrameAtTime, currentTime]);

  // Playback Loop
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= totalDuration) {
          if (!isRecording) {
            setIsPlaying(false);
          }
          return 0;
        }
        return next;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, totalDuration, isRecording]);

  // Real Browser Canvas + MediaRecorder WebM Export
  const handleExportWebM = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      setStatusMessage(
        lang === 'tr'
          ? 'Tarayıcınız MediaRecorder / captureStream API desteklemiyor. JSON proje çıktısı alabilirsiniz.'
          : 'Your browser does not support MediaRecorder / captureStream. You can export the JSON project file instead.'
      );
      return;
    }

    const mimeCandidates = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
    const supportedMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m));
    if (!supportedMime) {
      setStatusMessage(
        lang === 'tr'
          ? 'Bu tarayıcıda WebM video codec desteği bulunamadı.'
          : 'WebM video codec is not supported in this browser.'
      );
      return;
    }

    setIsRecording(true);
    setIsPlaying(false);
    setCurrentTime(0);
    setStatusMessage(
      lang === 'tr'
        ? `WebM video render ediliyor (${totalDuration.toFixed(1)} sn)... Lütfen bekleyin.`
        : `Rendering WebM video (${totalDuration.toFixed(1)}s)... Please wait.`
    );

    const stream = canvas.captureStream(30);
    const recorder = new MediaRecorder(stream, { mimeType: supportedMime });
    const chunks: BlobPart[] = [];

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${activeProject.id}-${activeProject.ratio.replace(':', 'x')}.webm`;
      a.click();
      URL.revokeObjectURL(url);
      setIsRecording(false);
      setStatusMessage(
        lang === 'tr'
          ? 'Gerçek WebM video dosyası oluşturuldu ve indirildi!'
          : 'Real WebM video file rendered and downloaded!'
      );
    };

    recorder.start();

    const startWall = performance.now();
    const renderLoop = (now: number) => {
      const elapsedSec = (now - startWall) / 1000;
      if (elapsedSec >= totalDuration) {
        drawFrameAtTime(totalDuration - 0.01);
        recorder.stop();
        return;
      }
      setCurrentTime(elapsedSec);
      drawFrameAtTime(elapsedSec);
      requestAnimationFrame(renderLoop);
    };

    requestAnimationFrame(renderLoop);
  };

  const handleSaveProjects = () => {
    try {
      localStorage.setItem(VIDEO_STORAGE_KEY, JSON.stringify(projects));
      setStatusMessage(
        lang === 'tr' ? 'Proje değişiklikleri tarayıcıya kaydedildi.' : 'Project saved to LocalStorage.'
      );
    } catch {
      // ignore
    }
  };

  const handleExportJson = () => {
    const jsonStr = JSON.stringify(activeProject, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeProject.id}-project.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (parsed && Array.isArray(parsed.scenes) && parsed.scenes.length > 0) {
          const imported: VideoProject = {
            id: `proj-${Date.now()}`,
            name: parsed.name || 'İçe Aktarılan Proje',
            ratio: parsed.ratio || '9:16',
            scenes: parsed.scenes,
          };
          setProjects((prev) => [imported, ...prev]);
          setActiveProjectId(imported.id);
          setSelectedSceneIdx(0);
          setStatusMessage(lang === 'tr' ? 'JSON proje şablonu içe aktarıldı.' : 'JSON project imported.');
        }
      } catch {
        setStatusMessage(lang === 'tr' ? 'Geçersiz JSON dosyası.' : 'Invalid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const handleSceneImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        imageCacheRef.current[currentScene.id] = img;
        updateScene({ imageDataUrl: dataUrl });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const dims = getCanvasDimensions(activeProject.ratio);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0A101D] text-slate-100 shadow-2xl">
      {/* Top Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-[#0D1526] px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Film className="h-5 w-5 text-blue-400" />
          <div>
            <div className="font-mono text-sm font-bold text-white">KINETIC FRAME STUDIO</div>
            <div className="text-xs text-slate-400">
              {lang === 'tr'
                ? 'HTML5 Canvas & MediaRecorder Tabanlı Programatik Video Motoru'
                : 'HTML5 Canvas & MediaRecorder Programmatic Video Engine'}
            </div>
          </div>
        </div>

        {/* Project Switcher & New Project */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={activeProject.id}
            onChange={(e) => {
              setActiveProjectId(e.target.value);
              setSelectedSceneIdx(0);
              setCurrentTime(0);
              setIsPlaying(false);
            }}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.ratio})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              const created: VideoProject = {
                id: `proj-${Date.now()}`,
                name: lang === 'tr' ? 'Yeni Özel Video Projesi' : 'New Custom Video Project',
                ratio: '9:16',
                scenes: [
                  {
                    id: `sc-${Date.now()}`,
                    title: lang === 'tr' ? 'YENİ KAMPANYA BAŞLIĞI' : 'NEW CAMPAIGN HEADLINE',
                    subtitle: lang === 'tr' ? 'Altyazı metnini sağ panelden düzenleyin.' : 'Edit caption from the inspector.',
                    metricBadge: 'RUZGAR DEV STUDIO',
                    durationSec: 2.5,
                    bgColor: '#091124',
                    accentColor: '#3B82F6',
                    animation: 'zoom-in',
                  },
                ],
              };
              setProjects((prev) => [created, ...prev]);
              setActiveProjectId(created.id);
              setSelectedSceneIdx(0);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-blue-500/60"
          >
            <Plus className="h-3.5 w-3.5" />
            {lang === 'tr' ? 'Yeni Proje' : 'New Project'}
          </button>
        </div>
      </div>

      {/* Format, Save, JSON & WebM Export Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#080D18] px-6 py-3">
        <div className="flex items-center gap-1.5">
          {(['9:16', '16:9', '1:1'] as const).map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => updateActiveProject((p) => ({ ...p, ratio }))}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
                activeProject.ratio === ratio
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-800 bg-slate-900 text-slate-300'
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSaveProjects}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 hover:border-slate-500"
          >
            <Save className="h-3.5 w-3.5 text-emerald-400" />
            {lang === 'tr' ? 'Kaydet' : 'Save'}
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 hover:border-slate-500"
          >
            <FileJson className="h-3.5 w-3.5 text-amber-400" />
            JSON
          </button>

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 hover:border-slate-500">
            <Upload className="h-3.5 w-3.5 text-blue-400" />
            JSON Yükle
            <input type="file" accept=".json,application/json" onChange={handleImportJson} className="hidden" />
          </label>

          <button
            type="button"
            disabled={isRecording}
            onClick={handleExportWebM}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            {isRecording
              ? lang === 'tr'
                ? 'Render Alınıyor...'
                : 'Rendering...'
              : lang === 'tr'
              ? 'Gerçek .WebM İndir'
              : 'Export .WebM Video'}
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="flex items-center gap-2 border-b border-slate-800 bg-blue-600/10 px-6 py-2.5 text-xs text-blue-200">
          <AlertCircle className="h-4 w-4 text-blue-400" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Main Editor Grid: Storyboard | Canvas Preview | Scene Inspector */}
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
        {/* Left: Storyboard Scenes */}
        <div className="space-y-3 lg:col-span-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-slate-300">
              {lang === 'tr' ? `SAHNELER (${activeProject.scenes.length})` : `SCENES (${activeProject.scenes.length})`}
            </span>
            <button
              type="button"
              onClick={() => {
                const newSc: VideoScene = {
                  id: `sc-${Date.now()}`,
                  title: lang === 'tr' ? 'YENİ SAHNE BAŞLIĞI' : 'NEW SCENE HEADLINE',
                  subtitle: lang === 'tr' ? 'Açıklama ve altyazı metni' : 'Subtitle caption text',
                  metricBadge: `SAHNE 0${activeProject.scenes.length + 1}`,
                  durationSec: 2.5,
                  bgColor: '#0F172A',
                  accentColor: '#3B82F6',
                  animation: 'slide-up',
                };
                updateActiveProject((p) => ({ ...p, scenes: [...p.scenes, newSc] }));
                setSelectedSceneIdx(activeProject.scenes.length);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-blue-500"
            >
              <Plus className="h-3 w-3" />
              {lang === 'tr' ? 'Sahne' : 'Scene'}
            </button>
          </div>

          <div className="space-y-2">
            {activeProject.scenes.map((sc, idx) => (
              <div
                key={sc.id}
                onClick={() => {
                  setSelectedSceneIdx(idx);
                  const offset = activeProject.scenes
                    .slice(0, idx)
                    .reduce((acc, item) => acc + item.durationSec, 0);
                  setCurrentTime(offset + 0.05);
                }}
                className={`cursor-pointer rounded-xl border p-3 transition ${
                  idx === safeSceneIdx
                    ? 'border-blue-500 bg-blue-600/15'
                    : 'border-slate-800 bg-[#0D1526] hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-blue-400">
                    #0{idx + 1} · {sc.durationSec}s
                  </span>
                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => {
                        const copy = [...activeProject.scenes];
                        [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
                        updateActiveProject((p) => ({ ...p, scenes: copy }));
                        setSelectedSceneIdx(idx - 1);
                      }}
                      className="rounded p-1 text-slate-400 hover:text-white disabled:opacity-30"
                      title="Yukarı Taşı"
                    >
                      <ArrowUp className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === activeProject.scenes.length - 1}
                      onClick={() => {
                        const copy = [...activeProject.scenes];
                        [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
                        updateActiveProject((p) => ({ ...p, scenes: copy }));
                        setSelectedSceneIdx(idx + 1);
                      }}
                      className="rounded p-1 text-slate-400 hover:text-white disabled:opacity-30"
                      title="Aşağı Taşı"
                    >
                      <ArrowDown className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const cloned: VideoScene = {
                          ...sc,
                          id: `sc-${Date.now()}`,
                          title: `${sc.title} (Kopya)`,
                        };
                        const copy = [...activeProject.scenes];
                        copy.splice(idx + 1, 0, cloned);
                        updateActiveProject((p) => ({ ...p, scenes: copy }));
                        setSelectedSceneIdx(idx + 1);
                      }}
                      className="rounded p-1 text-slate-400 hover:text-blue-300"
                      title="Sahneyi Çoğalt"
                    >
                      <CopyPlus className="h-3 w-3" />
                    </button>
                    {activeProject.scenes.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          const filtered = activeProject.scenes.filter((_, i) => i !== idx);
                          updateActiveProject((p) => ({ ...p, scenes: filtered }));
                          setSelectedSceneIdx(Math.max(0, idx - 1));
                        }}
                        className="rounded p-1 text-rose-400 hover:text-rose-300"
                        title="Sahneyi Sil"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-1 truncate text-xs font-semibold text-white">{sc.title}</div>
                <div className="truncate text-[11px] text-slate-400">{sc.subtitle}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Center: Live HTML5 Canvas Player & Timeline Scrubber */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-800 bg-[#060A14] p-4 lg:col-span-5">
          <div className="flex w-full flex-1 items-center justify-center overflow-hidden py-2">
            <canvas
              ref={canvasRef}
              width={dims.width}
              height={dims.height}
              className="max-h-[420px] w-auto max-w-full rounded-xl border border-slate-800 shadow-xl"
            />
          </div>

          <div className="mt-4 w-full space-y-2 border-t border-slate-800 pt-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-500"
                aria-label="Oynat / Duraklat"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
              </button>

              <input
                type="range"
                min={0}
                max={Math.max(0.1, totalDuration)}
                step={0.05}
                value={currentTime}
                onChange={(e) => {
                  setIsPlaying(false);
                  setCurrentTime(Number(e.target.value));
                }}
                className="flex-1 accent-blue-500"
              />

              <span className="font-mono text-xs text-slate-300">
                {currentTime.toFixed(1)}s / {totalDuration.toFixed(1)}s
              </span>
            </div>
          </div>
        </div>

        {/* Right: Scene Script, Colors, Duration & Image Inspector */}
        {currentScene && (
          <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0D1526] p-4 lg:col-span-4">
            <div className="font-mono text-xs font-bold text-blue-400">
              {lang === 'tr'
                ? `SAHNE #0${safeSceneIdx + 1} DÜZENLEYİCİ`
                : `SCENE #0${safeSceneIdx + 1} INSPECTOR`}
            </div>

            <div>
              <label className="block text-xs text-slate-400">
                {lang === 'tr' ? 'Üst Rozet Metni' : 'Top Badge Label'}
              </label>
              <input
                type="text"
                value={currentScene.metricBadge}
                onChange={(e) => updateScene({ metricBadge: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400">
                {lang === 'tr' ? 'Ana Sahne Başlığı' : 'Main Scene Title'}
              </label>
              <input
                type="text"
                value={currentScene.title}
                onChange={(e) => updateScene({ title: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400">
                {lang === 'tr' ? 'Altyazı / Açıklama Metni' : 'Subtitle / Caption'}
              </label>
              <textarea
                rows={2}
                value={currentScene.subtitle}
                onChange={(e) => updateScene({ subtitle: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-400">
                  {lang === 'tr' ? 'Süre (Saniye)' : 'Duration (Sec)'}
                </label>
                <input
                  type="number"
                  min={1}
                  max={15}
                  step={0.5}
                  value={currentScene.durationSec}
                  onChange={(e) =>
                    updateScene({ durationSec: Math.max(1, Number(e.target.value) || 2) })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400">
                  {lang === 'tr' ? 'Animasyon' : 'Animation'}
                </label>
                <select
                  value={currentScene.animation}
                  onChange={(e) =>
                    updateScene({ animation: e.target.value as VideoScene['animation'] })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-white"
                >
                  <option value="zoom-in">Zoom In</option>
                  <option value="slide-up">Slide Up</option>
                  <option value="pulse">Pulse</option>
                  <option value="pan-left">Pan Left</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-400">
                  {lang === 'tr' ? 'Arka Plan Rengi' : 'Background'}
                </label>
                <input
                  type="color"
                  value={currentScene.bgColor}
                  onChange={(e) => updateScene({ bgColor: e.target.value })}
                  className="mt-1 h-9 w-full cursor-pointer rounded border border-slate-700 bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400">
                  {lang === 'tr' ? 'Vurgu Rengi' : 'Accent Color'}
                </label>
                <input
                  type="color"
                  value={currentScene.accentColor}
                  onChange={(e) => updateScene({ accentColor: e.target.value })}
                  className="mt-1 h-9 w-full cursor-pointer rounded border border-slate-700 bg-slate-950"
                />
              </div>
            </div>

            <div>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-700 bg-slate-950/70 py-2.5 text-xs text-slate-300 hover:border-blue-500/60">
                <ImageIcon className="h-4 w-4 text-blue-400" />
                {lang === 'tr' ? 'Sahne Arka Plan Görseli Yükle' : 'Upload Scene Background Image'}
                <input type="file" accept="image/*" onChange={handleSceneImageUpload} className="hidden" />
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
