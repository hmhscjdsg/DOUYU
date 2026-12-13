import React, { useState } from 'react';
import HomeLive from './pages/HomeLive';
import HomeShort from './pages/HomeShort';
import HomeCommunity from './pages/HomeCommunity';
import HomeReplay from './pages/HomeReplay';
import HomeAltA from './pages/HomeAltA';
import HomeAltB from './pages/HomeAltB';
import DiscoverPage from './pages/DiscoverPage';
import LivePlayerPage from './pages/LivePlayerPage';
import SearchPage from './pages/SearchPage';
import ProfilePage from './pages/ProfilePage';
import ShortVideoFeedPage from './pages/ShortVideoFeedPage';
import CommunityPostPage from './pages/CommunityPostPage';
import TournamentHubPage from './pages/TournamentHubPage';
import SavedCollectionPage from './pages/SavedCollectionPage';
import ShortVideoFeedPage2 from './pages/ShortVideoFeedPage2';

const screens = [
  ['首页 · 直播', 'HOME'],
  ['首页 · 短视频', 'HOME'],
  ['首页 · 鱼吧', 'HOME'],
  ['首页 · 回放', 'HOME'],
  ['首页 · 方案 A', 'HOME'],
  ['首页 · 方案 B', 'HOME'],
  ['发现', 'DISCOVER'],
  ['直播间', 'LIVE'],
  ['搜索', 'DISCOVER'],
  ['我的', 'PROFILE'],
  ['短视频沉浸页', 'VIDEO'],
  ['鱼吧详情', 'COMMUNITY'],
  ['赛事直播中心', 'LIVE'],
  ['我的收藏夹', 'PROFILE'],
  ['短视频沉浸页 2', 'VIDEO'],
];

const pages = [
  HomeLive, HomeShort, HomeCommunity, HomeReplay, HomeAltA, HomeAltB,
  DiscoverPage, LivePlayerPage, SearchPage, ProfilePage,
  ShortVideoFeedPage, CommunityPostPage, TournamentHubPage,
  SavedCollectionPage, ShortVideoFeedPage2,
];

const filters = ['全部', 'HOME', 'DISCOVER', 'LIVE', 'VIDEO', 'COMMUNITY', 'PROFILE'];

export default function App() {
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState('全部');
  const Page = pages[active];
  const visibleScreens = screens.map((screen, index) => ({ screen, index }))
    .filter(({ screen }) => filter === '全部' || screen[1] === filter);

  const selectScreen = (index) => setActive(index);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080a0c] text-white">
      <div className="pointer-events-none fixed inset-0 opacity-40" aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse at 50% -12%, rgba(112,245,154,.14), transparent 48%)' }} />

      <header className="relative z-10 border-b border-white/10 bg-[#0b0e11]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 md:px-8">
          <a href="#top" className="flex items-center gap-3 no-underline text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#70f59a] text-sm font-black tracking-tight text-[#07110a]">D</span>
            <span className="text-lg font-black tracking-[0.18em]">DOUYU</span>
          </a>
          <div className="hidden items-center gap-2 text-[10px] font-semibold tracking-[0.22em] text-white/40 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#70f59a]" />
            DIGITAL PRODUCT · UI SHOWCASE
          </div>
        </div>
      </header>

      <section id="top" className="relative z-10 mx-auto max-w-[1240px] px-5 pb-10 pt-12 md:px-8 md:pb-14 md:pt-20">
        <div className="max-w-3xl">
          <p className="mb-5 text-[11px] font-bold tracking-[0.28em] text-[#70f59a]">PRODUCT DESIGN PORTFOLIO / 2026</p>
          <h1 className="text-5xl font-black tracking-[-0.06em] sm:text-6xl md:text-7xl">DOUYU<span className="text-[#70f59a]">.</span></h1>
          <p className="mt-5 text-sm font-medium tracking-wide text-white/65 md:text-base">陈馨仪 <span className="mx-1 text-white/25">/</span> 천신이 <span className="mx-1 text-white/25">/</span> CHEN XINYI</p>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 md:text-base md:leading-8">
            DOUYU 是一款围绕直播、短视频与兴趣社区打造的互动娱乐产品，串联内容发现、赛事观看与个人收藏体验。
            通过清晰的内容层级与直观的操作路径，让用户更轻松地探索感兴趣的内容。
          </p>
        </div>
        <div className="mt-9 flex flex-wrap gap-2 text-[10px] font-semibold tracking-[0.14em] text-white/45">
          <span className="rounded-full border border-white/10 px-3 py-2">15 SCREENS</span>
          <span className="rounded-full border border-white/10 px-3 py-2">LIVE STREAMING</span>
          <span className="rounded-full border border-white/10 px-3 py-2">COMMUNITY</span>
          <span className="rounded-full border border-white/10 px-3 py-2">SHORT VIDEO</span>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10 bg-[#0c0f12]/80">
        <div className="mx-auto max-w-[1240px] px-5 py-8 md:px-8 md:py-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-[0.24em] text-[#70f59a]">INTERFACE EXPLORATION</p>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">界面展示 <span className="ml-2 text-sm font-medium text-white/35">/ 15</span></h2>
            </div>
            <p className="text-xs text-white/35">选择页面，查看对应界面</p>
          </div>

          <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
            {filters.map((item) => (
              <button key={item} onClick={() => setFilter(item)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold tracking-wide transition ${filter === item ? 'border-[#70f59a] bg-[#70f59a] text-[#07110a]' : 'border-white/10 bg-white/[0.03] text-white/55 hover:border-white/30 hover:text-white'}`}>
                {item === '全部' ? '全部页面' : item}
              </button>
            ))}
          </div>

          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(320px,402px)] lg:gap-12">
            <div className="min-w-0">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                {visibleScreens.map(({ screen, index }) => (
                  <button key={index} onClick={() => selectScreen(index)}
                    className={`group rounded-xl border p-3 text-left transition ${active === index ? 'border-[#70f59a]/70 bg-[#70f59a]/[0.09]' : 'border-white/[0.08] bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]'}`}>
                    <span className="mb-2 block text-[9px] font-bold tracking-[0.18em] text-white/30">SCREEN {String(index + 1).padStart(2, '0')}</span>
                    <span className={`block text-xs font-semibold ${active === index ? 'text-[#70f59a]' : 'text-white/75'}`}>{screen[0]}</span>
                  </button>
                ))}
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] tracking-[0.16em] text-white/35">
                <span>DOUYU · APP EXPERIENCE</span>
                <span>DESIGNED BY CHEN XINYI</span>
              </div>
            </div>

            <aside className="mx-auto w-full max-w-[402px] lg:sticky lg:top-6">
              <div className="mb-3 flex items-center justify-between px-1">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.2em] text-[#70f59a]">LIVE PREVIEW</p>
                  <p className="mt-1 text-sm font-semibold text-white/85">{screens[active][0]}</p>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] tabular-nums text-white/45">{String(active + 1).padStart(2, '0')} / 15</span>
              </div>
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#08090b] shadow-[0_24px_90px_rgba(0,0,0,.55)]">
                <Page />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <button onClick={() => setActive((active + pages.length - 1) % pages.length)}
                  className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/65 transition hover:border-[#70f59a]/60 hover:text-white">← 上一页</button>
                <button onClick={() => setActive((active + 1) % pages.length)}
                  className="rounded-full bg-[#70f59a] px-4 py-2 text-xs font-bold text-[#07110a] transition hover:bg-[#8dffad]">下一页 →</button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-7 text-center text-[10px] tracking-[0.18em] text-white/30">
        DOUYU · CHEN XINYI · PERSONAL DESIGN PROJECT
      </footer>
    </main>
  );
}
