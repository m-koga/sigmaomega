// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Masanobu Koga
/* ================= A running page opened by links (the textbook's “open in SigmaOmega”) =================
   The links of the textbook open SigmaOmega in the tab named 'sigmaomega'. When that tab is already open, the
   browser keeps the page and changes only the address after '#': the page then opens the new scenario
   ('hashchange'). A page of the textbook on the same site that does not know the tab (opened by the student, or
   from another tab of the book) asks on the BroadcastChannel 'sigmaomega' whether SigmaOmega is open; the tab used
   most recently answers and is sent the address. */
import { isLang, LANG } from './020-i18n.ts';
import { loadScenarioFromURL } from './810-scenario-card.ts';
import { setLang } from './850-language.ts';

/** The name of the tab and of the channel of the textbook's links */
const LINK_TAB = 'sigmaomega';
// this tab among the pages of SigmaOmega of this browser, and when it was last used (the latest one answers)
const TAB_ID = Math.random().toString(36).slice(2);
let lastUsed = Date.now();

/** Opens the language and scenario of an address after '#' (#lang=ja&s=…) in this running page */
function openLinkHash(hash: string) {
  const m = hash.match(/[#&]lang=([A-Za-z-]+)/);
  const l = m && m[1].toLowerCase();
  if (isLang(l) && l !== LANG) setLang(l);
  loadScenarioFromURL(hash);
}

// a message of the channel: a question (is SigmaOmega open?) is answered; an address sent to this tab is opened
function onChannel(ch: BroadcastChannel, d: unknown) {
  if (!d || typeof d !== 'object') return;
  const msg = d as { type?: string; id?: string; tab?: string; hash?: unknown };
  if (msg.type === 'ping') ch.postMessage({ type: 'pong', id: msg.id, tab: TAB_ID, used: lastUsed });
  else if (msg.type === 'open' && msg.tab === TAB_ID && typeof msg.hash === 'string') {
    const hash = '#' + msg.hash.replace(/^#/, '');
    try {
      history.replaceState(null, '', hash);
    } catch (e) {}
    openLinkHash(hash);
    lastUsed = Date.now();
  }
}

/** Run once at start-up: names the tab, follows changes of the address, and answers the textbook's pages */
export function listenForLinks() {
  try {
    if (!window.name) window.name = LINK_TAB;
  } catch (e) {}
  addEventListener('hashchange', () => openLinkHash(location.hash));
  addEventListener('focus', () => (lastUsed = Date.now()));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') lastUsed = Date.now();
  });
  if (typeof BroadcastChannel === 'undefined') return;
  const ch = new BroadcastChannel(LINK_TAB);
  ch.onmessage = e => onChannel(ch, e.data);
}
