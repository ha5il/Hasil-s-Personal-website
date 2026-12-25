import purgeCSSPlugin from '@fullhuman/postcss-purgecss'

// Production builds drop every CSS class that is not found as a whole word in
// these files. A class put together at runtime must be added to the safelist.
const purge = purgeCSSPlugin({
  content: [
    './index.html',
    './src/**/*.{vue,js}',
    './node_modules/bootstrap-vue-next/dist/**/*.{js,mjs}'
  ],
  // Style blocks are cut out so a rule cannot keep itself alive.
  defaultExtractor: content =>
    content.replace(/<style[^]+?<\/style>/gi, '').match(/[\w-]+/g) || [],
  // Keeps [class*="..."] selectors, such as the print rule in App.vue.
  dynamicAttributes: ['class'],
  safelist: {
    standard: [
      /^(text-)?bg-(primary|secondary|info|warning|danger|dark)$/,
      /^(col|offset|order)(-(sm|md|lg|xl|xxl))?(-(\d+|auto|first|last))?$/,
      /^justify-content-/,
      'tooltip-arrow',
      /^bs-tooltip-/,
      /-(enter|leave)-(from|active|to)$/,
      /^data-v-/
    ]
  }
})

export default ({ env }) => ({ plugins: env === 'production' ? [purge] : [] })
