'use client';

import './lesson.css';

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { setMenu } from 'nextra-theme-docs';
import { FIELD, createProcess, initialHeight } from './engine/cmp-process';
import { CMP_ROOT } from '../../lib/routes';
import { Localized } from '../localized';
import { usePathname } from 'next/navigation';
import { localeFromPath } from '../../lib/locales';
import { textFor } from '../../lib/localization';

const LessonContext = createContext(null);
const steps = [
  { id: 'machine', title: '认识机台', view: 'scene' },
  { id: 'contact', title: '理解接触', view: 'contact' },
  { id: 'motion', title: '改变条件', view: 'scene' },
  { id: 'surface', title: '读表面', view: 'surface' },
  { id: 'history', title: '回看过程', view: 'surface' }
];
const partInfo = {
  head: ['载头', '从晶圆背面施压，柔性膜传递压力；晶圆工作面朝下，保持环约束边缘。'],
  pad: ['抛光垫', '与晶圆接触并产生相对滑动。两者的旋转中心错开，同方向、同转速也不代表没有滑动。'],
  conditioner: ['修整器', '独立修整抛光垫，不加工晶圆。本模型没有计算修整对垫面状态的影响。'],
  slurry: ['供浆', '为湿式 CMP 提供化学与磨粒作用的介质。本模型关浆后暂停新增去除。'],
  surface: ['工作面放大', '机台内朝下的同一工作面，经过翻转放大供观察；高度和层厚经过夸张。']
};

function Icon({ name, ...props }) {
  const paths = { play: 'm8 5 10 7-10 7Z', pause: 'M8 5v14M16 5v14', reset: 'M4 10a8 8 0 1 1 1 8M4 4v6h6', arrow: 'm9 5 7 7-7 7', back: 'm15 5-7 7 7 7' };
  return <svg viewBox="0 0 24 24" fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name]} /></svg>;
}

function Profile({ simulation, snapshot, probe, onProbe }) {
  const titleId = useId();
  const xToChart = x => 28 + (x + FIELD.width / 2) / FIELD.width * 584;
  const yToChart = height => 103 - (height - .65) / .85 * 85;
  const paths = useMemo(() => {
    let original = '', current = '';
    for (let i = 0; i <= 120; i++) {
      const x = -FIELD.width / 2 + i / 120 * FIELD.width;
      original += `${i ? 'L' : 'M'}${xToChart(x).toFixed(2)},${yToChart(initialHeight(x, probe.z)).toFixed(2)}`;
      current += `${i ? 'L' : 'M'}${xToChart(x).toFixed(2)},${yToChart(simulation.height(x, probe.z)).toFixed(2)}`;
    }
    return { original, current };
  }, [simulation, snapshot.dose, probe.z]);
  return (
    <Localized><div className="cmp-profile">
      <div className="cmp-profile-heading"><strong>同一截线的表面高度</strong><span><i className="line-original" />初始<i className="line-current" />当前</span></div>
      <svg viewBox="0 0 640 130" role="img" aria-labelledby={titleId} onPointerMove={event => {
        if (event.pointerType === 'touch' && !event.buttons) return;
        const rect = event.currentTarget.getBoundingClientRect();
        onProbe(Math.max(-2.8, Math.min(2.8, ((event.clientX - rect.left) / rect.width * 640 - 28) / 584 * FIELD.width - FIELD.width / 2)));
      }}>
        <title id={titleId}>表面高度剖线，虚线为初始高度，金色实线为当前高度</title>
        <path className="profile-grid" d="M28 23H612M28 63H612M28 103H612" />
        <text x="0" y="13">相对高度</text><text x="28" y="125">左</text><text x="604" y="125">右</text>
        <path className="profile-original" d={paths.original} />
        <path className="profile-current" d={paths.current} />
        <path className="profile-probe" d={`M${xToChart(probe.x)},17V108`} />
        <circle cx={xToChart(probe.x)} cy={yToChart(simulation.height(probe.x, probe.z))} r="3.5" className="profile-point" />
      </svg>
      <div className="cmp-profile-readings"><label className="cmp-probe"><span>移动探针</span><input aria-label="沿截线移动探针" type="range" min="-2.8" max="2.8" step=".01" value={probe.x} onChange={event => onProbe(Number(event.target.value))} /><output>{simulation.height(probe.x, probe.z).toFixed(2)}</output></label><span className="cmp-relief">起伏保留 <output>{Math.round(snapshot.remainingRelief * 100)}%</output></span></div>
    </div></Localized>
  );
}

export function CmpLesson({ children }) {
  const lang = localeFromPath(usePathname());
  const simulation = useMemo(() => createProcess(), []);
  const [snapshot, setSnapshot] = useState(() => simulation.get());
  const [probe, setProbe] = useState({ x: 0, z: 0 });
  const [activeStep, setActiveStep] = useState(0);
  const [follow, setFollow] = useState(true);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [selected, setSelected] = useState(null);
  const scene = useRef(null), viewer = useRef(null), narrative = useRef(null), lab = useRef(null);
  const currentStep = useRef(activeStep);
  currentStep.current = activeStep;

  useEffect(() => {
    let disposed = false, mounted;
    setReady(false); setError(false);
    import('./engine/cmp-experience').then(({ mountExperience }) => {
      if (disposed) return;
      mounted = mountExperience(scene.current, simulation, {
        translate: value => textFor(value, lang),
        onFrame: state => { if (!disposed) setSnapshot(state); },
        onSelect: part => { if (!disposed) setSelected(part); },
        onProbe: point => { if (!disposed) setProbe(point); }
      });
      viewer.current = mounted;
      mounted.setView(steps[currentStep.current].view);
      setReady(true);
      window.__cmpTutorial = { process: simulation, viewer: mounted };
    }).catch(() => { if (!disposed) setError(true); });
    return () => {
      disposed = true; mounted?.dispose(); viewer.current = null;
      if (window.__cmpTutorial?.process === simulation) delete window.__cmpTutorial;
    };
  }, [simulation, retry, lang]);

  useEffect(() => {
    const elements = [...narrative.current.querySelectorAll('[data-lesson-step]')];
    let frame;
    const updateStep = () => {
      const stacked = window.innerWidth < 1200;
      const top = stacked ? Math.max(90, lab.current.getBoundingClientRect().bottom + 12) : 90;
      const target = stacked ? Math.min(window.innerHeight - 35, top + 40) : window.innerHeight * .38;
      const visible = elements.map((element, index) => ({ index, rect: element.getBoundingClientRect() }))
        .filter(({ rect }) => rect.top < window.innerHeight - 15 && rect.bottom > top);
      const containing = visible.find(({ rect }) => rect.top <= target && rect.bottom > target);
      const next = containing || visible.sort((a, b) => Math.abs(a.rect.top - target) - Math.abs(b.rect.top - target))[0];
      if (next) setActiveStep(next.index);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(updateStep); };
    updateStep();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, []);

  useEffect(() => { if (follow && ready) viewer.current?.setView(steps[activeStep].view); }, [activeStep, follow, ready]);
  useEffect(() => {
    const links = [...document.querySelectorAll('aside a[href*="#cmp-"]')];
    for (const link of links) {
      if (new URL(link.href).hash === `#cmp-${steps[activeStep].id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    window.dispatchEvent(new Event('tutorial-section-change'));
    return () => { for (const link of links) link.removeAttribute('aria-current'); };
  }, [activeStep]);

  const refresh = useCallback(() => setSnapshot(viewer.current?.getState() || simulation.get()), [simulation]);
  const set = useCallback(patch => { simulation.set(patch); refresh(); }, [simulation, refresh]);
  const changeProbe = x => { viewer.current?.setProbe(x, probe.z); setProbe(point => ({ ...point, x })); };
  const navigate = index => {
    const next = Math.max(0, Math.min(steps.length - 1, index));
    setActiveStep(next);
    setMenu(false);
    window.history.replaceState(window.history.state, '', `#cmp-${steps[next].id}`);
    const target = document.getElementById(`cmp-${steps[next].id}`);
    if (target) {
      const offset = window.innerWidth < 1200 ? lab.current.offsetHeight + 84 : 104;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  };
  useEffect(() => {
    // Keep same-page chapter/search links in this experiment and account for the sticky stage.
    const onClick = event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest('a[href]');
      if (!anchor || anchor.target === '_blank') return;
      const url = new URL(anchor.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const index = steps.findIndex(step => url.hash === `#cmp-${step.id}`);
      if (index >= 0) { event.preventDefault(); navigate(index); }
    };
    const fromHash = steps.findIndex(step => location.hash === `#cmp-${step.id}`);
    const frame = fromHash >= 0 ? requestAnimationFrame(() => navigate(fromHash)) : null;
    document.addEventListener('click', onClick, true);
    return () => { cancelAnimationFrame(frame); document.removeEventListener('click', onClick, true); };
  }, []);
  const action = name => {
    if (name === 'head') viewer.current?.select('head');
    if (name === 'contact') viewer.current?.setView('contact');
    if (name === 'lift') set({ lift: !simulation.get().lift });
    if (name === 'run') set({ running: !simulation.get().running });
    if (name === 'surface') viewer.current?.setView('surface');
    if (name === 'pause') set({ running: false });
    if (name === 'rewind') { simulation.seek(0); refresh(); }
    if (name === 'resume') set({ running: true });
    if (name === 'slurry') set({ slurry: !simulation.get().slurry });
  };
  const status = !snapshot.running ? '已暂停' : snapshot.lift ? '载头抬起 · 去除暂停' : !snapshot.slurry ? '供浆关闭 · 去除暂停' : snapshot.pressure === 0 ? '压力为零 · 去除暂停' : snapshot.speed < 1e-8 ? '相对运动为零 · 去除暂停' : '接触中 · 表面持续变化';

  return (
    <Localized><LessonContext.Provider value={{ activeStep, action, snapshot, ready }}>
      <div className="cmp-course" data-ready={ready}>
        <div className="cmp-reading-bar"><span>一台机台，一段连续的平整化过程。</span><label><input type="checkbox" checked={follow} onChange={event => setFollow(event.target.checked)} />视角跟随讲解</label></div>
        <div className="cmp-lesson-layout">
          <div ref={lab} className="cmp-lab-column">
            <div className="cmp-lab">
              <div className="cmp-stage">
                <div ref={scene} className="cmp-scene" />
                {!ready && <div className="cmp-loading" role="status">{error ? <><span>三维场景暂时无法载入</span><button onClick={() => setRetry(value => value + 1)}>重新载入</button></> : <><span className="cmp-loading-line" />正在建立三维场景…</>}</div>}
                <div className="cmp-stage-top"><span>旋转式 CMP · 单工位教学模型</span><div className="cmp-views" role="group" aria-label="观察视角">{[['scene', '全景'], ['contact', '接触剖面'], ['surface', '表面']].map(([view, label]) => <button key={view} aria-pressed={(snapshot.view || 'scene') === view} disabled={!ready} onClick={() => { setFollow(false); viewer.current?.setView(view); }}>{label}</button>)}</div></div>
                <div className="cmp-stage-bottom"><span><i data-running={snapshot.removing} />{status}</span><label><input type="checkbox" checked={snapshot.section || false} disabled={!ready} onChange={event => { viewer.current?.setSection(event.target.checked); refresh(); }} />剖开载头</label></div>
              </div>
              <div className="cmp-transport"><button className="cmp-run" disabled={!ready} onClick={() => set({ running: !snapshot.running })}><Icon name={snapshot.running ? 'pause' : 'play'} />{snapshot.running ? '暂停' : '开始演示'}</button><button className="cmp-reset" disabled={!ready} onClick={() => { simulation.reset(); refresh(); }}><Icon name="reset" />重置</button><div className="cmp-interventions"><button disabled={!ready} aria-pressed={snapshot.lift} onClick={() => set({ lift: !snapshot.lift })}>{snapshot.lift ? '放下载头' : '抬起载头'}</button><button disabled={!ready} aria-pressed={snapshot.slurry} onClick={() => set({ slurry: !snapshot.slurry })}>供浆{snapshot.slurry ? '开启' : '关闭'}</button></div></div>
              <Profile simulation={simulation} snapshot={snapshot} probe={probe} onProbe={changeProbe} />
              <div className="cmp-history"><label htmlFor="cmp-history-range">过程回看</label><input id="cmp-history-range" type="range" min="0" max={snapshot.historyEnd} step=".01" value={snapshot.time} disabled={snapshot.historyEnd < .05} onChange={event => { simulation.seek(Number(event.target.value)); refresh(); }} /><output>{snapshot.time.toFixed(1)} s</output></div>
              <details className="cmp-conditions"><summary>压力与转速<span>相对速度 {snapshot.normalizedSpeed.toFixed(2)} ×</span></summary><div className="cmp-parameter-grid">{[['pressure', '相对压力', 2, .05, '×'], ['padRPM', '抛光垫转速', 90, 1, 'rpm'], ['headRPM', '载头转速', 90, 1, 'rpm']].map(([key, label, max, step, unit]) => <label key={key}><span>{label}<output>{key === 'pressure' ? snapshot[key].toFixed(2) : snapshot[key]} {unit}</output></span><input aria-label={label} type="range" min="0" max={max} step={step} value={snapshot[key]} onChange={event => set({ [key]: Number(event.target.value) })} /></label>)}<p>参数只影响之后的变化。初始条件下的平均相对速度记为 1。</p></div></details>
              {selected && partInfo[selected] && <div className="cmp-selected" role="status"><strong>{partInfo[selected][0]}</strong><p>{partInfo[selected][1]}</p><button onClick={() => { viewer.current?.select(null); setSelected(null); }} aria-label="关闭部件说明">关闭说明</button></div>}
              <div className="cmp-step-navigation"><button aria-label="上一段讲解" disabled={activeStep === 0} onClick={() => navigate(activeStep - 1)}><Icon name="back" /></button><div role="group" aria-label="讲解步骤">{steps.map((step, index) => <button key={step.id} aria-current={activeStep === index ? 'step' : undefined} aria-label={`${index + 1}. ${step.title}`} onClick={() => navigate(index)}><span>{index + 1}</span><span>{step.title}</span></button>)}</div><button aria-label="下一段讲解" disabled={activeStep === steps.length - 1} onClick={() => navigate(activeStep + 1)}><Icon name="arrow" /></button></div>
            </div>
            <p className="cmp-model-caption">定性教学模型 · 层厚与表面起伏经过放大，不输出真实材料去除率。</p>
          </div>
          <div ref={narrative} className="cmp-narrative"><nav className="cmp-chapter-outline" aria-label="本节目录"><strong>本节目录</strong><span>五段连续讲解</span><ol>{steps.map((step, index) => <li key={step.id}><a href={`#cmp-${step.id}`} aria-current={activeStep === index ? 'location' : undefined}><span>{index + 1}</span>{step.title}</a></li>)}</ol></nav>{children}<div className="cmp-course-end"><strong>把动作、接触与结果连起来</strong><p>你可以继续操作同一个实验，或查看模型的适用边界和原始资料。</p><a href={`${CMP_ROOT}/model/`}>模型与适用边界 <span aria-hidden="true">→</span></a></div></div>
        </div>
      </div>
    </LessonContext.Provider></Localized>
  );
}

export function LessonStep({ id, number, title, children }) {
  const { activeStep } = useContext(LessonContext);
  return <section id={`cmp-${id}`} className="cmp-lesson-step" data-lesson-step={id} data-active={activeStep === number - 1}><div className="cmp-step-title"><span>{number}</span><h2>{title}</h2></div>{children}</section>;
}

export function LessonAction({ action, children }) {
  const context = useContext(LessonContext);
  return <button className="cmp-lesson-action" disabled={!context.ready} onClick={() => context.action(action)}>{children}<Icon name="arrow" /></button>;
}
