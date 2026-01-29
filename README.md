# A/B Test JS Demo Module

Demo code from a webinar presented on January 28, 2026, demonstrating A/B testing with JavaScript in Drupal.

## Prerequisites

This module requires the following Drupal modules to be installed:

- [A/B Test JS](https://www.drupal.org/project/abjs)
- [Google Tag Manager](https://www.drupal.org/project/google_tag)

Additionally, you should have:
- Google Tag Manager configured with tags connected to **Google Analytics 4 (GA4)**
- Google Tag Manager configured with tags connected to **Microsoft Clarity**

## The `abjs` Directory

The `abjs` directory contains example conditions and experiences for A/B testing. **This directory does not need to be in version control** - it's included here for convenience and as a reference.

The JavaScript code in the `abjs/conditions/` and `abjs/experiences/` directories should be copied and pasted into the A/B Test JS module's UI when creating your conditions and experiences.

### Directory Structure

```
abjs/
├── conditions/       # Condition scripts for targeting users
│   ├── home_jan2026.js
│   └── ip_range.js
└── experiences/      # Experience scripts for A/B test variations
    ├── best_developer_jan2026.js
    ├── home_jan2026_control.js
    └── home_jan2026_jenna.js
```

## Documentation

For complete documentation on using the A/B Test JS module, see:
https://www.drupal.org/node/2716391
