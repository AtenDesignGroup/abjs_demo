/**
 * @file
 * A/B Testing - Home Contact Adjustment
 *
 * Test group - modifies home page contact elements and sends tracking event.
 */

(function() {
  'use strict';

  const TEST_EVENT = 'aten-home-contact-jenna';

  // Create keyframe animations
  document.write("<style>@keyframes fadeInOut { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }</style>");
  document.write("<style>@keyframes growShrink { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }</style>");

  function sendTestEvent() {
    if (typeof Drupal === 'undefined' || !Drupal.ABTestingHelper) {
      setTimeout(sendTestEvent, 200);
      return;
    }

    try {
      Drupal.ABTestingHelper.sendABTestEvent(TEST_EVENT);
      console.log('[ABJS] Test:', TEST_EVENT);
    } catch (e) {
      console.error('[ABJS] Error:', e);
    }
  }

  function applyModifications() {
    // Target footer signup wrapper and set background color to aqua
    const signupWrapper = document.querySelector('div.footer__signup-wrapper');
    if (signupWrapper) {
      signupWrapper.style.backgroundColor = 'aqua';
    }

    // Target footer signup text link, change text and add fading animation
    const signupLink = document.querySelector('div.footer__signup-text a');
    if (signupLink) {
      signupLink.textContent = 'Contact Jenna today!';
      signupLink.style.color = 'black';
      signupLink.style.animation = 'fadeInOut 2s ease-in-out infinite';
    }

    // Target first large button and change background and text
    const largeButton = document.querySelector('a.button--large');
    if (largeButton) {
      largeButton.style.backgroundColor = 'aqua';
      largeButton.style.color = 'black';
      largeButton.textContent = 'Contact Jenna today!';
      largeButton.style.animation = 'growShrink 2s ease-in-out infinite';
    }
  }

  function init() {
    applyModifications();
    sendTestEvent();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
