/* =============================================
   main.js — Hero hover expand effekti
   ============================================= */

(function () {
  'use strict';

  const heroSection = document.getElementById('hero');
  const heroWrap    = document.querySelector('.hero-wrap');

  if (!heroSection || !heroWrap) return;

  /* --- Expand on mouseenter --- */
  heroSection.addEventListener('mouseenter', () => {
    heroWrap.classList.add('hero--expanded');
  });

  /* --- Shrink on mouseleave --- */
  heroSection.addEventListener('mouseleave', () => {
    heroWrap.classList.remove('hero--expanded');
  });

})();
