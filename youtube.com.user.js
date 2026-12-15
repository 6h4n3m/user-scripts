// ==UserScript==
// @name         YouTube Preferred Quality
// @namespace    ahmed.youtube.preferred.quality
// @version      1.0.2
// @downloadURL  https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/youtube.com.user.js
// @updateURL    https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/youtube.com.user.js
// @description  Prefer 1080p Premium when available, otherwise 1440p, otherwise 1080p and down.
// @author       Ahmed Ghanem
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @run-at       document-start
// @sandbox      raw
// @inject-into  page
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  if (window.__ytPreferredQualityInstalled) return;
  window.__ytPreferredQualityInstalled = true;

  const QUALITY_ORDER = ['hd1440', 'hd1080', 'hd720', 'large', 'medium', 'small', 'tiny'];
  const PLAYER_SELECTOR = '#movie_player, #shorts-player';
  const confirmed = new WeakMap();

  function pickQuality(list) {
    const playable = list.filter(
      q => q && q.isPlayable !== false && q.quality && q.quality !== 'auto' && q.quality !== 'unknown'
    );
    if (!playable.length) return null;

    const premium1080 = playable.find(
      q => q.quality === 'hd1080' && (q.paygatedQualityDetails || /premium/i.test(q.qualityLabel || ''))
    );
    if (premium1080) return premium1080;

    for (const level of QUALITY_ORDER) {
      const match = playable.find(q => q.quality === level);
      if (match) return match;
    }

    return playable[0];
  }

  function apply(player, isPlaying = false) {
    if (
      !player ||
      typeof player.getAvailableQualityData !== 'function' ||
      typeof player.setPlaybackQualityRange !== 'function' ||
      player.classList.contains('ad-showing')
    ) {
      return;
    }

    const videoId = player.getVideoData?.()?.video_id;
    if (!videoId || confirmed.get(player) === videoId) return;

    const list = player.getAvailableQualityData();
    if (!Array.isArray(list) || !list.length) return;

    const target = pickQuality(list);
    if (!target) return;

    const hasPref = typeof player.getPreferredQuality === 'function';
    const pref = hasPref ? player.getPreferredQuality() : null;

    if (!hasPref || !pref || pref === 'auto' || pref === 'unknown') {
      if (target.formatId) {
        player.setPlaybackQualityRange(target.quality, target.quality, target.formatId);
      } else {
        player.setPlaybackQualityRange(target.quality, target.quality);
      }
    }

    if (isPlaying) {
      const prefAfter = hasPref ? player.getPreferredQuality() : null;
      if (!hasPref || (prefAfter && prefAfter !== 'auto' && prefAfter !== 'unknown')) {
        confirmed.set(player, videoId);
      }
    }
  }

  function onMediaEvent(event) {
    if (!(event.target instanceof HTMLVideoElement)) return;
    const player = event.target.closest(PLAYER_SELECTOR);
    if (player) apply(player, event.type === 'playing');
  }

  for (const type of ['loadedmetadata', 'play', 'playing']) {
    document.addEventListener(type, onMediaEvent, true);
  }

  for (const player of document.querySelectorAll(PLAYER_SELECTOR)) {
    apply(player, player.getPlayerState?.() === 1);
  }
})();
