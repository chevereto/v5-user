import { h } from 'vue'
import { withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'
import ScreenVideo from './ScreenVideo.vue'

const heroChecks = [
  { label: 'Upload media', link: '/features/upload/local' },
  { label: 'Albums', link: '/features/content/album' },
  { label: 'Explore & search', link: '/features/explore/menu' },
  { label: 'ShareX & PUP', link: '/integrations/sharex' },
]

const checkIcon = () =>
  h(
    'svg',
    {
      class: 'hero-check-icon',
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '3',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
    },
    [h('path', { d: 'M20 6 9 17l-5-5' })],
  )

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ScreenVideo', ScreenVideo)
  },
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'home-hero-actions-after': () =>
        h(
          'ul',
          { class: 'hero-checks' },
          heroChecks.map(({ label, link }) =>
            h('li', null, [h('a', { class: 'hero-check', href: withBase(link) }, [checkIcon(), label])]),
          ),
        ),
      'aside-ads-before': () =>
        h(
          'a',
          {
            class: 'cloud-promo',
            href: 'https://cloud.chevereto.com',
            target: '_blank',
            rel: 'noopener noreferrer',
          },
          [
            h('img', { src: withBase('/products/cloud/social-preview.png'), alt: 'Chevereto Cloud' }),
            h('span', { class: 'cloud-promo__text' }, 'Deploy your Chevereto application in seconds'),
          ],
        ),
    }),
} satisfies Theme
