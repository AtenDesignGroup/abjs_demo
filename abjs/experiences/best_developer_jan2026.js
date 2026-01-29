/**
 * @file
 * A/B Testing - Best Developer Marquee
 *
 * Adds a large marquee celebrating Joel as the best developer at Aten.
 */

(function() {
  'use strict';

  console.log('[Best Developer] Script loaded');

  // Create marquee styles
  const styles = `
    <style>
      @keyframes scroll {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-100%); }
      }

      .joel-marquee {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 9999;
        background: linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1, #f7b731, #5f27cd);
        background-size: 300% 300%;
        animation: gradientShift 5s ease infinite;
        padding: 20px 0;
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      }

      @keyframes gradientShift {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }

      .joel-marquee__content {
        display: inline-block;
        white-space: nowrap;
        animation: scroll 15s linear infinite;
        font-family: 'Arial Black', sans-serif;
        font-size: 48px;
        font-weight: bold;
        color: #ffffff;
        text-shadow:
          3px 3px 0 #000,
          -1px -1px 0 #000,
          1px -1px 0 #000,
          -1px 1px 0 #000,
          4px 4px 8px rgba(0, 0, 0, 0.5);
        letter-spacing: 3px;
        padding: 0 50px;
      }

      .joel-marquee__content::before,
      .joel-marquee__content::after {
        content: ' ⭐ ';
        display: inline-block;
        margin: 0 20px;
      }

      body {
        padding-top: 88px !important;
      }

      @media (max-width: 768px) {
        .joel-marquee {
          padding: 15px 0;
        }
        .joel-marquee__content {
          font-size: 32px;
        }
        body {
          padding-top: 70px !important;
        }
      }
    </style>
  `;

  function createMarquee() {
    console.log('[Best Developer] Creating marquee...');

    // Add styles to head
    document.head.insertAdjacentHTML('beforeend', styles);
    console.log('[Best Developer] Styles added to head');

    // Create marquee element
    const marquee = document.createElement('div');
    marquee.className = 'joel-marquee';
    marquee.innerHTML = `
      <div class="joel-marquee__content">
        Joel is the best developer at Aten
      </div>
    `;

    // Insert at the beginning of body
    document.body.insertBefore(marquee, document.body.firstChild);
    console.log('[Best Developer] Marquee element inserted into DOM');
  }

  function sendEvent() {
    console.log('[Best Developer] Attempting to send event...');

    if (typeof Drupal === 'undefined' || !Drupal.ABTestingHelper) {
      console.log('[Best Developer] Drupal.ABTestingHelper not ready, retrying in 200ms...');
      setTimeout(sendEvent, 200);
      return;
    }

    try {
      Drupal.ABTestingHelper.sendABTestEvent('aten-best-developer');
      console.log('[Best Developer] Event sent successfully: aten-best-developer');
    } catch (e) {
      console.error('[Best Developer] Error sending event:', e);
    }
  }

  function init() {
    console.log('[Best Developer] Init function called');
    console.log('[Best Developer] Document ready state:', document.readyState);
    createMarquee();
    sendEvent();
  }

  console.log('[Best Developer] Setting up event listeners...');
  console.log('[Best Developer] Current document ready state:', document.readyState);

  if (document.readyState === 'loading') {
    console.log('[Best Developer] Document still loading, adding DOMContentLoaded listener');
    document.addEventListener('DOMContentLoaded', init);
  } else {
    console.log('[Best Developer] Document already loaded, calling init immediately');
    init();
  }
})();
