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
const embed = (c) => (c.list
  ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(c.list)}`
  : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(c.video)}`);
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
        <iframe src="${esc(embed(c))}" title="${esc(c.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>`}
      <span class="tags"><span class="school s-${esc(c.school)}">${esc(schoolLabel(c.school))}</span><span class="topic">${tp.icon} ${esc(tp.label)}</span></span>
      <h2>${esc(c.title)}</h2>
      <p class="muted">${esc(c.channel)} · ${meta(c)} · <a href="${esc(ytUrl(c))}" target="_blank" rel="noopener">유튜브에서 보기 ↗</a></p>
      ${c.list && !c.noEmbed ? '<p class="tip">▶ 강의 전체가 순서대로 이어서 재생됩니다. 영상 오른쪽 위 목록 버튼으로 원하는 회차를 고를 수 있어요.</p>' : ''}
      <div class="note"><b>💡 수업 설계 포인트</b><p>${esc(c.note)}</p></div>
    </section>
    ${more.length ? `<h3 class="sec">함께 보면 좋은 강의</h3><div class="grid">${more.map(card).join('')}</div>` : ''}`;
  window.scrollTo(0, 0);
}

function render() {
  const h = location.hash || '#/';
  const m = h.match(/^#\/c\/([\w-]+)$/);
  if (m) coursePage(m[1]); else listPage();
}

$('#foot-note').textContent = `조회수는 ${UPDATED.replace(/-/g, '.')} 기준입니다. ${NOT_FOUND_NOTE}`;
window.addEventListener('hashchange', render);
render();
