(function(Drupal, drupalSettings) {
  'use strict';

  Drupal.ABTestingHelper = {
    initialized: false,

    onReady: function(callback) {
      let clarityReady = false;
      let gaReady = false;

      const checkReady = () => {
        if (clarityReady && gaReady) {
          callback();
        }
      };

      if (window.clarity && typeof clarity === 'function') {
        clarityReady = true;
      } else {
        document.addEventListener('clarity:ready', () => {
          clarityReady = true;
          checkReady();
        });
        setTimeout(() => {
          if (window.clarity) {
            clarityReady = true;
            checkReady();
          }
        }, 2000);
      }

      if (window.gtag && typeof gtag === 'function') {
        gaReady = true;
      } else {
        window.addEventListener('load', () => {
          if (window.gtag) {
            gaReady = true;
            checkReady();
          }
        });
        setTimeout(() => {
          if (window.gtag) {
            gaReady = true;
            checkReady();
          }
        }, 2000);
      }

      checkReady();
    },

    sendABTestEvent: function(testVariant) {
      if (!testVariant || typeof testVariant !== 'string') {
        console.error('[AB Test] Invalid test variant provided');
        return;
      }

      this.onReady(() => {
        if (window.clarity && typeof clarity === 'function') {
          try {
            clarity("set", "ab_test", testVariant);
            console.log(`[AB Test] Clarity event set: ab_test = ${testVariant}`);
          } catch (e) {
            console.error('[AB Test] Clarity error:', e);
          }
        } else {
          console.warn('[AB Test] Clarity not available');
        }

        if (window.dataLayer) {
          try {
            // Push to data layer for GTM to capture and forward to GA4
            window.dataLayer.push({
              'event': 'ab_test',
              'variant': testVariant
            });
            console.log(`[AB Test] Data layer event sent: ab_test = ${testVariant}`);
          } catch (e) {
            console.error('[AB Test] Data layer error:', e);
          }
        } else {
          console.warn('[AB Test] Data layer not available');
        }
      });
    }
  };

})(Drupal, drupalSettings);
