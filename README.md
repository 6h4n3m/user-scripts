# User Scripts & Styles

Personal UserScripts (for Tampermonkey / Violentmonkey) and UserStyles (for Stylus).

## UserScripts

| Script | Description | Install |
| --- | --- | --- |
| [Viki DASH Quality Floor](scripts/src/viki.com.user.ts) | Keep Viki DASH playback at 1080p or higher when available. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/scripts/dist/viki.com.user.js) |
| [YouTube Preferred Quality](scripts/src/youtube.com.user.ts) | Prefer 1080p Premium when available, otherwise 1440p, otherwise 1080p and down. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/scripts/dist/youtube.com.user.js) |

## UserStyles

| Style | Description | Install |
| --- | --- | --- |
| [Apple Music](styles/music.apple.com.user.css) | Use Ubuntu fonts in Apple Music. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/music.apple.com.user.css) |
| [GitHub](styles/github.com.user.css) | Use Ubuntu for text and JetBrains Mono for code on GitHub. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/github.com.user.css) |
| [Inoreader](styles/inoreader.com.user.css) | Use Ubuntu fonts and medium article titles in Inoreader. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/inoreader.com.user.css) |
| [Kotaku](styles/kotaku.com.user.css) | Use Ubuntu fonts for body text on Kotaku. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/kotaku.com.user.css) |
| [Polygon](styles/polygon.com.user.css) | Use Ubuntu fonts for card titles on Polygon. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/polygon.com.user.css) |
| [Reddit](styles/reddit.com.user.css) | Use Ubuntu for text and JetBrains Mono for code on Reddit. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/reddit.com.user.css) |
| [ResetEra](styles/resetera.com.user.css) | Use Ubuntu for text, Berkeley Mono Variable for code, and fix post spacing on ResetEra. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/resetera.com.user.css) |
| [Slack](styles/app.slack.com.user.css) | Use Ubuntu and IBM Plex Sans fonts in Slack. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/app.slack.com.user.css) |
| [Stem Darkening](styles/stem-darkening.user.css) | Apply subtle stem darkening to text across all websites. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/stem-darkening.user.css) |
| [WhatsApp](styles/web.whatsapp.com.user.css) | Use Ubuntu and Arabic fallback fonts in WhatsApp Web. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/web.whatsapp.com.user.css) |
| [X](styles/x.com.user.css) | Use custom fonts and medium bold text on X. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/x.com.user.css) |
| [Youku](styles/youku.tv.user.css) | Use Ubuntu fonts for subtitles. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/youku.tv.user.css) |
| [YouTube](styles/youtube.com.user.css) | Use Ubuntu fonts and adjust compact title styling on YouTube. | [Install](https://raw.githubusercontent.com/6h4n3m/user-scripts/refs/heads/master/styles/youtube.com.user.css) |

## Development

UserScripts are written in TypeScript under `scripts/src/` and compiled to `scripts/dist/`.

```bash
npm install
npm run build   # compile scripts/src -> scripts/dist
npm run check   # type-check without emitting
```
