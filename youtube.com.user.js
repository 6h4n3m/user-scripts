// ==UserScript==
// @name         YouTube Preferred Quality
// @namespace    ahmed.youtube.preferred.quality
// @version      1.0.3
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
  const applied = new WeakMap();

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

  function apply(player) {
    if (
      !player ||
      typeof player.getAvailableQualityData !== 'function' ||
      typeof player.setPlaybackQualityRange !== 'function' ||
      player.classList.contains('ad-showing')
    ) {
      return;
    }

    const videoId = player.getVideoData?.()?.video_id;
    if (!videoId || applied.get(player) === videoId) return;

    const list = player.getAvailableQualityData();
    if (!Array.isArray(list) || !list.length) return;

    const target = pickQuality(list);
    if (!target) return;

    applied.set(player, videoId);
    if (target.formatId) {
      player.setPlaybackQualityRange(target.quality, target.quality, target.formatId);
    } else {
      player.setPlaybackQualityRange(target.quality, target.quality);
    }
  }

  document.addEventListener(
    'loadedmetadata',
    event => {
      if (!(event.target instanceof HTMLVideoElement)) return;
      const player = event.target.closest(PLAYER_SELECTOR);
      if (player) apply(player);
    },
    true
  );

  for (const video of document.querySelectorAll('video')) {
    if (video.readyState >= 1) {
      const player = video.closest(PLAYER_SELECTOR);
      if (player) apply(player);
    }
  }
})();
