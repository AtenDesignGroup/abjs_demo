/**
 * @file
 * A/B Testing Control Script
 *
 * Control group - sends aten-home-current event for tracking.
 */

(function() {
  'use strict';

  const CONTROL_EVENT = 'aten-home-current';

  function sendControlEvent() {
    if (typeof Drupal === 'undefined' || !Drupal.ABTestingHelper) {
      setTimeout(sendControlEvent, 200);
      return;
    }

    try {
      Drupal.ABTestingHelper.sendABTestEvent(CONTROL_EVENT);
      console.log('[ABJS] Control:', CONTROL_EVENT);
    } catch (e) {
      console.error('[ABJS] Error:', e);
    }
  }

  function init() {
    sendControlEvent();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
