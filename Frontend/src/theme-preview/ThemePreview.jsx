import React, { useState } from 'react';
import { Link } from 'react-router';
import { SAMPLE, THEMES } from './themes';
import './theme-preview.css';

const TONES = {
  dusk: { sky: '#3b426b', glow: '#f4b183', land: '#232742', accent: '#e9a27a', moon: '#f7e8d0' },
  sea: { sky: '#2b5563', glow: '#9bd2d0', land: '#193340', accent: '#c8e4dc', moon: '#edf6f2' },
  violet: { sky: '#4b3b66', glow: '#cf9de2', land: '#241c38', accent: '#e4c4f0', moon: '#f5e9fa' },
  amber: { sky: '#5b4a39', glow: '#f0c27b', land: '#2b241d', accent: '#f6d79d', moon: '#fff2d8' },
};

function Poster({ tone = 'dusk', className = '' }) {
  const c = TONES[tone] || TONES.dusk;
  const gid = `tp-sky-${tone}`;
  return (
    <svg className={className} viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.sky} />
          <stop offset="100%" stopColor={c.land} />
        </linearGradient>
      </defs>
      <rect width="200" height="260" fill={`url(#${gid})`} />
      <circle cx="142" cy="72" r="34" fill={c.glow} opacity="0.9" />
      <circle cx="142" cy="72" r="52" fill={c.glow} opacity="0.18" />
      <path d="M0 188 L48 132 L94 176 L132 124 L200 192 L200 260 L0 260 Z" fill={c.land} />
      <path d="M0 214 Q60 190 118 214 T200 206 L200 260 L0 260 Z" fill={c.accent} opacity="0.16" />
      <path d="M96 260 L96 196 Q96 178 108 174 Q120 178 120 196 L120 260 Z" fill={c.moon} opacity="0.88" />
      <circle cx="108" cy="164" r="10" fill={c.moon} opacity="0.88" />
      <circle cx="36" cy="46" r="1.6" fill={c.moon} opacity="0.8" />
      <circle cx="64" cy="28" r="1.2" fill={c.moon} opacity="0.7" />
      <circle cx="176" cy="38" r="1.4" fill={c.moon} opacity="0.7" />
      <rect x="14" y="232" width="46" height="3" rx="1" fill={c.moon} opacity="0.55" />
    </svg>
  );
}

function PreviewScenes({ view }) {
  const showHome = view === 'all' || view === 'home';
  const showCard = view === 'all' || view === 'card';
  const showDetail = view === 'all' || view === 'detail';
  const f = SAMPLE.featured;

  return (
    <div className='tp-scenes'>
      {showHome && (
        <section className='tp-scene tp-home' aria-label='Home screen preview'>
          <div className='tp-mini-header'>
            <span className='tp-mini-brand'>Anime List</span>
            <span className='tp-mini-nav'>Collection · Watchlist · Search</span>
          </div>
          <div className='tp-home-head'>
            <div>
              <span className='tp-kicker'>MY COLLECTION</span>
              <h3 className='tp-h1'>The shelf</h3>
            </div>
            <span className='tp-count'>04 titles</span>
          </div>
          <div className='tp-rail'>
            {SAMPLE.collection.map((item, i) => (
              <div className={`tp-spine ${i === 0 ? 'is-selected' : ''}`} key={item.id}>
                <Poster tone={item.tone} className='tp-spine-art' />
                <span className='tp-spine-code'>{item.code}</span>
                <span className='tp-spine-name'>{item.title}</span>
                <span className='tp-spine-rating'>{item.rating}</span>
              </div>
            ))}
          </div>
          <div className='tp-pullout'>
            <Poster tone={f.tone} className='tp-pullout-art' />
            <div className='tp-pullout-body'>
              <span className='tp-kicker'>SELECTED TITLE</span>
              <h4 className='tp-h2'>{f.title}</h4>
              <p className='tp-copy'>{f.synopsis}</p>
              <div className='tp-row'>
                <span className='tp-rating'>★ {f.rating} / 10</span>
                <span className='tp-btn tp-btn-primary'>Open details</span>
                <span className='tp-btn tp-btn-ghost'>Remove</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {showCard && (
        <section className='tp-scene tp-card-section' aria-label='Anime card preview'>
          <span className='tp-kicker'>ANIME CARD</span>
          <article className='tp-card'>
            <Poster tone={f.tone} className='tp-card-art' />
            <div className='tp-card-body'>
              <h4 className='tp-card-title'>{f.title}</h4>
              <p className='tp-copy'>{f.synopsis}</p>
              <div className='tp-row'>
                <span className='tp-rating'>★ {f.rating} / 10</span>
              </div>
              <div className='tp-row tp-card-actions'>
                <span className='tp-btn tp-btn-primary'>Add to collection</span>
                <span className='tp-btn tp-btn-secondary'>Save to watchlist</span>
              </div>
            </div>
          </article>
        </section>
      )}

      {showDetail && (
        <section className='tp-scene tp-detail-section' aria-label='Detail view preview'>
          <span className='tp-kicker'>DETAIL VIEW</span>
          <article className='tp-detail'>
            <Poster tone={f.tone} className='tp-detail-art' />
            <div className='tp-detail-body'>
              <span className='tp-btn tp-btn-ghost tp-back'>← Back to collection</span>
              <h4 className='tp-h2'>{f.title}</h4>
              <p className='tp-copy'>{f.synopsis}</p>
              <div className='tp-field'>
                <span className='tp-field-label'>RATING (0–10)</span>
                <span className='tp-input'>{f.rating}</span>
              </div>
              <div className='tp-row'>
                <span className='tp-btn tp-btn-primary'>Save rating</span>
                <span className='tp-btn tp-btn-danger'>Remove</span>
              </div>
            </div>
          </article>
        </section>
      )}
    </div>
  );
}

const VIEWS = [
  { id: 'all', label: 'All three views' },
  { id: 'home', label: 'Home screen' },
  { id: 'card', label: 'Anime card' },
  { id: 'detail', label: 'Detail view' },
];

export default function ThemePreview() {
  const [view, setView] = useState('all');
  const [focus, setFocus] = useState('all');
  const [replay, setReplay] = useState(0);

  const shown = focus === 'all' ? THEMES : THEMES.filter((t) => t.id === focus);

  return (
    <div className='tp-page'>
      <header className='tp-toolbar'>
        <div className='tp-toolbar-inner'>
          <div className='tp-toolbar-title'>
            <Link to='/' className='tp-back-link'>← Anime List</Link>
            <h1>Theme preview</h1>
            <p>Same home screen, anime card and detail view in three directions, light and dark.</p>
          </div>
          <div className='tp-toolbar-actions'>
            <div className='tp-control-group' role='group' aria-label='Preview view'>
              {VIEWS.map((v) => (
                <button
                  key={v.id}
                  type='button'
                  className={`tp-control ${view === v.id ? 'is-active' : ''}`}
                  aria-pressed={view === v.id}
                  onClick={() => setView(v.id)}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <div className='tp-control-group' role='group' aria-label='Focus theme'>
              <button type='button' className={`tp-control ${focus === 'all' ? 'is-active' : ''}`} aria-pressed={focus === 'all'} onClick={() => setFocus('all')}>All 3</button>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type='button'
                  className={`tp-control ${focus === t.id ? 'is-active' : ''}`}
                  aria-pressed={focus === t.id}
                  onClick={() => setFocus(t.id)}
                >
                  {t.name}
                </button>
              ))}
            </div>
            <button type='button' className='tp-replay' onClick={() => setReplay((n) => n + 1)}>
              ↻ Replay signature motion
            </button>
          </div>
        </div>
      </header>

      <div className='tp-note'>
        <strong>Sample content only.</strong> The same fictional sample titles and abstract artwork appear in every frame so layout, type, colour and motion can be compared directly. All text pairs below pass WCAG AA (≥4.5:1).
      </div>

      <main className={`tp-grid ${focus === 'all' ? '' : 'tp-grid-focused'}`}>
        {shown.map((theme) => (
          <section className='tp-theme-col' key={theme.id} data-tp-theme={theme.id} aria-label={`${theme.name} theme`}>
            <div className='tp-theme-info'>
              <div className='tp-theme-top'>
                <h2>{theme.name}</h2>
                <span className='tp-theme-index'>0{THEMES.indexOf(theme) + 1}</span>
              </div>
              <p className='tp-theme-concept'>{theme.concept}</p>
              <dl className='tp-theme-spec'>
                <div><dt>Fonts</dt><dd>{theme.fonts}</dd></div>
                <div><dt>Layout</dt><dd>{theme.layout}</dd></div>
                <div><dt>Signature</dt><dd>{theme.signature}</dd></div>
                <div><dt>Motion</dt><dd>{theme.motion}</dd></div>
                <div><dt>Palette</dt><dd className='tp-swatches'>
                  {theme.palette.map((p) => (
                    <span key={p.name} className='tp-swatch-pair' title={`${p.name}: ${p.light} / ${p.dark}`}>
                      <i style={{ background: p.light }} />
                      <i style={{ background: p.dark }} />
                    </span>
                  ))}
                </dd></div>
                <div><dt>Contrast</dt><dd>{theme.contrast.light}<br />{theme.contrast.dark}</dd></div>
              </dl>
            </div>

            {['light', 'dark'].map((mode) => (
              <div className='tp-frame' data-tp-theme={theme.id} data-tp-mode={mode} key={mode}>
                <div className='tp-frame-label'>
                  <span>{mode === 'light' ? 'Light' : 'Dark'} mode</span>
                  <span className='tp-frame-theme'>{theme.name}</span>
                </div>
                <div className='tp-frame-content is-animating' key={`${replay}-${view}`}>
                  <PreviewScenes view={view} />
                </div>
              </div>
            ))}
          </section>
        ))}
      </main>
    </div>
  );
}
