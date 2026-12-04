Copies of the call orb's dependencies (walkie-call-orb-demo.html), served from the site
instead of a CDN so the orb doesn't wait on one, on a phone above all:
- `paper/`: Paper Shaders 0.0.81 (@paper-design/shaders, Apache-2.0, see
  `paper/LICENSE` and `paper/NOTICE`): the shader mount, the heatmap shader and
  the two helpers the orb imports, copied unchanged from `node_modules`.
- `dialkit/`: DialKit 2.0.2 (MIT, see `dialkit/LICENSE`), the tuning panel.
"Copy component" still hands out the CDN addresses, so the copy works anywhere.
