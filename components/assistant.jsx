'use client';

import { useEffect, useRef, useState } from 'react';
import { setMenu } from 'nextra-theme-docs';
import { usePathname } from 'next/navigation';
import { CMP_EXPERIMENT } from '../lib/routes';
import { Localized } from './localized';
import { localeFromPath } from '../lib/locales';

function AssistantIcon({ close = false }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={close ? 'm6 6 12 12M18 6 6 18' : 'M5 4h14v12H9l-4 4V4Zm4 4h6M9 12h4'} /></svg>;
}

function currentContext() {
  const state = window.__cmpTutorial?.process.get();
  return {
    section: document.querySelector('[data-lesson-step][data-active="true"] h2')?.textContent || document.querySelector('main h1')?.textContent,
    path: location.pathname,
    locale: localeFromPath(location.pathname),
    parameters: state ? Object.fromEntries(['pressure', 'padRPM', 'headRPM', 'time', 'remainingRelief', 'lift', 'slurry', 'running'].map(key => [key, state[key]])) : {}
  };
}

export function TutorialAssistant() {
  const localizedPath = usePathname();
  const pathname = localizedPath.replace(/^\/(zh-CN|zh-TW|en|ja|ko)(?=\/|$)/,'') || '/';
  const suggestions = pathname === CMP_EXPERIMENT ? ['为什么同转速仍会滑动？', '抬起载头后，表面为什么不恢复？', '高度曲线的读数代表什么？'] : pathname === '/' ? ['芯片从沙子到出货经历哪些阶段？', '光刻、刻蚀和薄膜如何配合？', '前段和后段有什么区别？'] : ['这一章最重要的概念是什么？', '用简单的例子解释这一节。', '这一章和前后章节有什么联系？'];
  const [open, setOpen] = useState(false);
  const [configured, setConfigured] = useState(null);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [section, setSection] = useState('全书课程');
  const dialog = useRef(null), trigger = useRef(null), input = useRef(null), transcript = useRef(null), controller = useRef(null);
  const close = () => { dialog.current?.close(); setOpen(false); trigger.current?.focus(); };

  const checkConnection = async () => {
    setConfigured(null);
    try {
      const response = await fetch('/api/assistant/');
      if (!response.ok) throw new Error();
      setConfigured((await response.json()).configured);
    } catch { setConfigured(false); }
  };

  useEffect(() => {
    if (!open) return;
    setMenu(false);
    const panel = dialog.current;
    if (matchMedia('(max-width: 767px)').matches) panel.showModal(); else panel.show();
    setSection(currentContext().section || '全书课程');
    checkConnection();
    input.current?.focus({ preventScroll: true });
    const escape = event => { if (event.key === 'Escape') { event.preventDefault(); close(); } };
    window.addEventListener('keydown', escape);
    return () => { window.removeEventListener('keydown', escape); if (panel.open) panel.close(); };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const update = () => setSection(currentContext().section || '全书课程');
    update();
    window.addEventListener('tutorial-section-change', update);
    return () => window.removeEventListener('tutorial-section-change', update);
  }, [open, pathname]);
  useEffect(() => { if (open) transcript.current?.scrollTo({ top: transcript.current.scrollHeight, behavior: 'instant' }); }, [messages, pending, open, error]);
  useEffect(() => () => controller.current?.abort(), []);

  const ask = async event => {
    event.preventDefault();
    if (!question.trim() || !configured || pending) return;
    const context = currentContext();
    setSection(context.section || '全书课程');
    const next = [...messages, { role: 'user', content: question.trim() }];
    setMessages(next); setQuestion(''); setError(''); setPending(true);
    controller.current = new AbortController();
    try {
      const response = await fetch('/api/assistant/', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-19).map(({ role, content }) => ({ role, content })), context }),
        signal: controller.current.signal
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '暂时无法回答，请重试。');
      setMessages([...next, { role: 'assistant', content: data.answer, citations: data.citations }]);
    } catch (failure) {
      if (failure.name !== 'AbortError') { setError(failure.message); setQuestion(next.at(-1).content); setMessages(next.slice(0, -1)); }
    } finally { setPending(false); }
  };

  return <Localized><>
    <button ref={trigger} className="tutorial-ai-trigger" aria-expanded={open} aria-controls="tutorial-assistant" onClick={() => open ? close() : setOpen(true)}><AssistantIcon /><span>AI 问答</span></button>
    <dialog ref={dialog} id="tutorial-assistant" className="tutorial-assistant" aria-labelledby="assistant-title" onCancel={event => { event.preventDefault(); close(); }}>
      <header className="assistant-header"><div><AssistantIcon /><h2 id="assistant-title">教程助手</h2></div><button onClick={close} aria-label="关闭 AI 问答"><AssistantIcon close /></button></header>
      <div className="assistant-context"><span>正在学习</span><strong>{section}</strong></div>
      <div ref={transcript} className="assistant-transcript" aria-live="polite" aria-busy={pending}>
        {!messages.length && <div className="assistant-welcome"><h3>{pathname === CMP_EXPERIMENT ? '把刚才的现象，' : '把陌生的概念，'}<br />再问明白一点。</h3><p>结合当前章节与教程内容解释，并附上可以回读的教材出处。</p><div className="assistant-suggestions">{suggestions.map(text => <button key={text} onClick={() => { setQuestion(text); input.current?.focus(); }}>{text}<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" /></svg></button>)}</div></div>}
        {messages.map((message, index) => <div key={index} className={`assistant-message assistant-message-${message.role}`}><span>{message.role === 'user' ? '你' : '教程助手'}</span><p data-no-translate="true">{message.content}</p>{message.citations?.length > 0 && <nav aria-label="回答依据" className="assistant-citations">{message.citations.map(citation => <a key={citation.number} href={citation.href} onClick={() => { if (matchMedia('(max-width: 767px)').matches) close(); }}><span>{citation.number}</span>{citation.title}</a>)}</nav>}</div>)}
        {pending && <p className="assistant-pending" role="status">正在结合教程整理回答…</p>}
        {error && <p className="assistant-error" role="alert">{error}</p>}
      </div>
      <form className="assistant-form" onSubmit={ask}>
        {configured === false && <div className="assistant-connection"><span>尚未连接模型服务</span><button type="button" onClick={checkConnection}>重新检查</button></div>}
        <label className="assistant-input-label" htmlFor="assistant-question">关于这一节，你想问什么？</label>
        <textarea ref={input} id="assistant-question" rows={3} maxLength={4000} value={question} onChange={event => setQuestion(event.target.value)} placeholder={pathname === CMP_EXPERIMENT ? "例如：改变压力后，曲线会怎样？" : "例如：这一章和前一章有什么联系？"} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) ask(event); }} />
        <div className="assistant-submit"><span>{configured === null ? '正在检查连接…' : '基于教材解答 · 结论请对照原文'}</span><button type="submit" disabled={!configured || !question.trim() || pending}>{pending ? '回答中…' : '发送问题'}<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button></div>
      </form>
    </dialog>
  </></Localized>;
}
