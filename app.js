// 미국 명문대 창업·AI전략 강의 모음
// 화면: 목록(#/) → 강의 보기(#/c/강의ID)
// 강의 데이터는 courses.js 에 있습니다.

import { COURSES, SCHOOLS, TOPICS, UPDATED, NOT_FOUND_NOTE } from './courses.js';

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const main = $('#main');

const schoolLabel = (k) => (SCHOOLS.find((s) => s.key === k) || { label: k }).label;
const topicOf = (k) => TOPICS.find((t) => t.key === k) || { icon: '📺', label: k };
const compact = (n) => new Intl.NumberFormat('ko', { notation: 'compact', maximumFractionDigits: 1 }).format(n || 0);
const thumb = (c) => `https://i.ytimg.com/vi/${encodeURIComponent(c.thumb || c.video)}/mqdefault.jpg`;
// enablejsapi: 지금 재생 중인 회차를 알아내려고 유튜브 플레이어 API를 켭니다
const apiParams = () => `enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
const embed = (c) => (c.list
  ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(c.list)}&${apiParams()}`
  : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(c.video)}?${apiParams()}`);
const ytUrl = (c) => (c.list
  ? `https://www.youtube.com/playlist?list=${encodeURIComponent(c.list)}`
  : `https://www.youtube.com/watch?v=${encodeURIComponent(c.video)}`);
const meta = (c) => [
  c.views ? `${c.list ? '총 조회수' : '조회수'} ${compact(c.views)}회` : '',
  c.list ? `강의 ${c.count}개` : '',
  c.term,
].filter(Boolean).map(esc).join(' · ');

const state = { school: '', topic: '', q: '', sort: 'new' };

function card(c) {
  const tp = topicOf(c.topic);
  return `
    <a class="card" href="#/c/${esc(c.id)}">
      <span class="thumb"><img src="${thumb(c)}" alt="" loading="lazy" width="320" height="180">${c.list ? `<span class="badge">▶ 강의 ${c.count}개</span>` : ''}${c.noEmbed ? '<span class="badge yt">유튜브에서 재생</span>' : ''}</span>
      <span class="info">
        <span class="tags"><span class="school s-${esc(c.school)}">${esc(schoolLabel(c.school))}</span><span class="topic">${tp.icon} ${esc(tp.label)}</span></span>
        <b>${esc(c.title)}</b>
        <small>${esc(c.channel)}</small>
        <small>${meta(c)}</small>
      </span>
    </a>`;
}

function listPage() {
  const totalLectures = COURSES.reduce((n, c) => n + (c.count || 1), 0);
  const chips = (name, items, all) => `
    <div class="chips" role="group" aria-label="${esc(all)}">
      <button type="button" data-${name}="">${esc(all)}</button>
      ${items.map((it) => `<button type="button" data-${name}="${esc(it.key)}">${it.icon ? `${it.icon} ` : ''}${esc(it.label)} <span>${COURSES.filter((c) => c[name] === it.key).length}</span></button>`).join('')}
    </div>`;
  main.innerHTML = `
    <section class="hero">
      <h1>미국 명문대 창업·AI전략 강의</h1>
      <p>MIT · Stanford · UC Berkeley · Harvard가 유튜브에 공개한 실제 수업을 모았습니다.<br>
      AI 비즈니스 전략, 창업·스타트업 수업을 설계할 때 참고하세요.</p>
      <div class="stats"><span><b>${COURSES.length}</b> 과정</span><span><b>${totalLectures}</b> 강의</span><span><b>${SCHOOLS.length}</b> 학교</span></div>
    </section>
    ${chips('school', SCHOOLS, '모든 학교')}
    ${chips('topic', TOPICS, '모든 주제')}
    <div class="filters">
      <input id="q" type="search" placeholder="강의 제목 검색 (예: startup, AI)" value="${esc(state.q)}">
      <select id="sort" aria-label="정렬">
        <option value="new">최신순</option>
        <option value="views">조회수순</option>
        <option value="count">강의 많은 순</option>
      </select>
    </div>
    <p class="count" id="count"></p>
    <div class="grid" id="grid"></div>`;
  $('#sort').value = state.sort;
  const draw = () => {
    $$('[data-school]').forEach((b) => b.classList.toggle('on', b.dataset.school === state.school));
    $$('[data-topic]').forEach((b) => b.classList.toggle('on', b.dataset.topic === state.topic));
    const q = state.q.trim().toLowerCase();
    const list = COURSES.filter((c) => (!state.school || c.school === state.school)
      && (!state.topic || c.topic === state.topic)
      && (!q || [c.title, c.channel, schoolLabel(c.school), c.note].some((x) => (x || '').toLowerCase().includes(q))));
    const by = { new: (a, b) => b.year - a.year, views: (a, b) => b.views - a.views, count: (a, b) => b.count - a.count }[state.sort];
    list.sort(by);
    $('#count').textContent = `과정 ${list.length}개`;
    $('#grid').innerHTML = list.length ? list.map(card).join('') : '<div class="empty">조건에 맞는 강의가 없습니다.</div>';
  };
  $$('[data-school]').forEach((b) => { b.onclick = () => { state.school = b.dataset.school; draw(); }; });
  $$('[data-topic]').forEach((b) => { b.onclick = () => { state.topic = b.dataset.topic; draw(); }; });
  $('#q').oninput = (e) => { state.q = e.target.value; draw(); };
  $('#sort').onchange = (e) => { state.sort = e.target.value; draw(); };
  draw();
}

function coursePage(id) {
  const c = COURSES.find((x) => x.id === id);
  if (!c) { main.innerHTML = '<div class="panel">강의를 찾을 수 없습니다. <a href="#/">목록으로</a></div>'; return; }
  const tp = topicOf(c.topic);
  const more = COURSES.filter((x) => x !== c && (x.topic === c.topic || x.school === c.school))
    .sort((a, b) => (b.topic === c.topic) - (a.topic === c.topic) || b.year - a.year).slice(0, 4);
  main.innerHTML = `
    <a href="#/" class="back">← 강의 목록</a>
    <section class="panel">
      ${c.noEmbed ? `
      <a class="player outside" href="${esc(ytUrl(c))}" target="_blank" rel="noopener">
        <img src="${thumb(c)}" alt="">
        <span class="outside-msg"><b>▶ 유튜브에서 보기</b><small>이 강의는 학교에서 다른 사이트 재생을 막아 두어 유튜브에서 열립니다.</small></span>
      </a>` : `
      <div class="player">
        <iframe id="yt-frame" src="${esc(embed(c))}" title="${esc(c.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>`}
      <span class="tags"><span class="school s-${esc(c.school)}">${esc(schoolLabel(c.school))}</span><span class="topic">${tp.icon} ${esc(tp.label)}</span></span>
      <h2>${esc(c.title)}</h2>
      <p class="muted">${esc(c.channel)} · ${meta(c)}</p>
      <div class="actions">
        <a class="btn" href="${esc(ytUrl(c))}" target="_blank" rel="noopener">▶ 유튜브에서 보기 ↗</a>
        <button type="button" class="btn nlm" id="to-nlm">✨ Gemini 노트북으로 보내기</button>
      </div>
      ${c.list && !c.noEmbed ? '<p class="tip">▶ 강의 전체가 순서대로 이어서 재생됩니다. 영상 오른쪽 위 목록 버튼으로 원하는 회차를 고를 수 있어요.</p>' : ''}
      <div class="note"><b>💡 수업 설계 포인트</b><p>${esc(c.note)}</p></div>
    </section>
    ${more.length ? `<h3 class="sec">함께 보면 좋은 강의</h3><div class="grid">${more.map(card).join('')}</div>` : ''}`;
  window.scrollTo(0, 0);
  player = null;
  if (!c.noEmbed) connectPlayer();
  $('#to-nlm').onclick = () => sendToNotebookLM(c);
}

// ───────────── Gemini 노트북(옛 이름 NotebookLM)으로 보내기 ─────────────
// Gemini 노트북에는 다른 사이트가 소스를 자동으로 넣어 주는 공식 방법이 없습니다.
// 그래서 (1) 지금 보는 회차의 유튜브 링크를 복사하고 (2) Gemini 노트북을 새 탭으로 연 뒤
// (3) 붙여넣기 안내를 보여 줍니다. 학생은 Ctrl+V 만 하면 됩니다.

const NOTEBOOKLM_URL = 'https://notebook.google.com/';
let player = null;

// 유튜브 플레이어 API를 한 번만 불러와서 화면의 iframe에 연결
let ytApi = null;
function loadYtApi() {
  if (!ytApi) {
    ytApi = new Promise((resolve) => {
      if (window.YT && window.YT.Player) { resolve(window.YT); return; }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(window.YT); };
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    });
  }
  return ytApi;
}
async function connectPlayer() {
  try {
    const YT = await loadYtApi();
    const el = $('#yt-frame');
    if (el) player = new YT.Player(el);
  } catch (e) { console.warn('YouTube API', e); }
}

// 지금 재생 중인 회차 (플레이어를 못 읽으면 첫 강의)
function currentVideo(c) {
  try {
    const d = player && player.getVideoData && player.getVideoData();
    if (d && d.video_id) return { id: d.video_id, title: d.title || '' };
  } catch { /* 플레이어 준비 전 */ }
  return { id: c.video || c.thumb, title: '' };
}

// 즉시(동기) 복사: 페이지에 포커스가 있는 지금 이 순간에 끝남
function copyNow(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch { return false; }
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* 아래 방법으로 */ }
  return copyNow(text);
}

// 1단계: 버튼을 누르면 이 화면에서 바로 링크를 복사하고 안내 창을 띄움
// (새 탭을 먼저 열면 이 페이지가 포커스를 잃어 일부 브라우저가 복사를 막기 때문)
function sendToNotebookLM(c) {
  const v = currentVideo(c);
  const url = `https://www.youtube.com/watch?v=${v.id}`;
  const copiedNow = copyNow(url);
  const copiedApi = navigator.clipboard && navigator.clipboard.writeText
    ? navigator.clipboard.writeText(url).then(() => true, () => false)
    : Promise.resolve(false);
  copiedApi.then((ok) => showNlmGuide(c, v, url, copiedNow || ok));
}

function showNlmGuide(c, v, url, copied) {
  $('#nlm-guide')?.remove();
  const d = document.createElement('dialog');
  d.id = 'nlm-guide';
  d.className = 'guide';
  d.innerHTML = `
    <form method="dialog">
      <h3>✨ Gemini 노트북으로 보내기</h3>
      <p class="g-status ${copied ? 'ok' : 'warn'}">${copied ? '✅ 이 영상의 유튜브 링크를 복사했어요.' : '⚠️ 브라우저가 자동 복사를 막았어요. 아래 링크를 길게 눌러(또는 선택해) 복사해 주세요.'}</p>
      <div class="g-video">
        <small>보낼 영상${c.list ? ' (지금 보고 있는 회차)' : ''}</small>
        ${v.title ? `<b>${esc(v.title)}</b>` : ''}
        <input class="g-url" value="${esc(url)}" readonly aria-label="유튜브 링크">
      </div>
      <ol class="g-steps">
        <li>아래 <b>Gemini 노트북 열기</b>를 누르세요 (새 탭)</li>
        <li><b>새 노트북 만들기</b> (또는 기존 노트북 열기) → <b>소스 추가</b> → <b>YouTube</b></li>
        <li>입력칸에 <b>Ctrl+V</b> (휴대폰은 길게 눌러 붙여넣기) → <b>삽입</b></li>
      </ol>
      <p class="g-note">링크는 자동으로 입력되지 않아요. Gemini 노트북이 다른 사이트의 자동 입력을 허용하지 않아서, 3번에서 직접 붙여넣어야 합니다.</p>
      <p class="g-tip">💡 소스가 들어가면 요약, 학습 가이드, 퀴즈, 오디오 개요(팟캐스트), 마인드맵 같은 새 학습 자료를 만들 수 있어요.${c.list ? ' 다른 회차도 넣으려면 영상에서 그 회차를 재생한 뒤 다시 누르세요.' : ''}</p>
      <div class="g-actions">
        <button class="btn" value="close">닫기</button>
        <button type="button" class="btn" id="g-copy">링크 다시 복사</button>
        <a class="btn nlm" id="g-open" href="${NOTEBOOKLM_URL}" target="_blank" rel="noopener">Gemini 노트북 열기 ↗</a>
      </div>
    </form>`;
  document.body.appendChild(d);
  d.querySelector('#g-copy').onclick = async (e) => {
    const ok = await copyText(url);
    e.target.textContent = ok ? '✅ 복사했어요' : '복사 실패 — 링크를 직접 선택해 주세요';
  };
  d.querySelector('.g-url').onclick = (e) => e.target.select();
  // 2단계: 열기 직전에 한 번 더 복사 (안내를 읽는 사이 다른 걸 복사했을 수도 있으니)
  d.querySelector('#g-open').addEventListener('click', () => { copyNow(url); });
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.showModal();
  d.querySelector('#g-open').focus();
}

function render() {
  const h = location.hash || '#/';
  const m = h.match(/^#\/c\/([\w-]+)$/);
  if (m) coursePage(m[1]); else listPage();
}

$('#foot-note').textContent = `조회수는 ${UPDATED.replace(/-/g, '.')} 기준입니다. ${NOT_FOUND_NOTE}`;
window.addEventListener('hashchange', render);
render();
