
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/onboarding/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/onboarding"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 24678, hash: '969377bbf89dc224f54c4f8a761d4ce70aad7fc160be94500794729a90297194', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17131, hash: 'bca90d659064cf791670eb7b747ecf69300e7146dfe2bf395c0c83fe6e6c15cc', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 186841, hash: '7d28470a226e4d37308370a7235b143148d95fe13cd512d95384e4df0a40b867', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-DTTV3AOM.css': {size: 8100, hash: 'jHWbwFO0LXY', text: () => import('./assets-chunks/styles-DTTV3AOM_css.mjs').then(m => m.default)}
  },
};
