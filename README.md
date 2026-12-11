# flugel.biz Qwik City Version

稼働している自分自身の SolidStart 製屋号サイトを、Qwik へリプレイスした実験リポジトリです。

**Note:** 本リポジトリは、実験場という性質であるため Issues 及び Pull Requests は受け付けておりません。

## Tech Stack

- Qwik City 2.0.0-rc.5 (SSG)
- TypeScript
- Sass
- ky
- Valibot
- Shiki

## Replaced Features

- SolidStart から Qwik への翻訳（Solid JSX → Qwik JSX、Solid Signal → Qwik Signal、関数の QRL 化）
- グローバルストアから Context へ変更
- Meta 生成機構を Qwik に合わせた上で適用（Solid JSX → Qwik JSX、SiteMeta コンポーネント → siteMeta ファイル、MetaTags コンポーネント → export const head）
- Shiki コードの色付け実行をビルド時に生成、クライアント時の実行なし
- Performance タブで、トップアクセス・リンク遷移・戻る進む遷移の LCP を計測

## Replaced Festival Repositories

- [Solid 2 版](https://github.com/wings1685/flugel-website-solid2)
- [SolidStart 版](https://github.com/wings1685/flugel-website)
- [SvelteKit 版](https://github.com/wings1685/flugel-website-sveltekit)
- [Next.js 版](https://github.com/wings1685/flugel-website-next)
- [Nuxt 版](https://github.com/wings1685/flugel-website-nuxt)
- [Astro + Solid / Svelte / Vue 版](https://github.com/wings1685/flugel-website-astro)
- [Astro + React 版](https://github.com/wings1685/flugel-website-astro-react)

## Related Articles

- [同一サイトの 9 フレームワークパターンでのリプレイス祭](https://wings.hatenablog.com/entry/replaceFestival)
- [Meta 生成機構祭](https://wings.hatenablog.com/entry/metaFestival)
- [Astro の MPA / SPA で Performance タブでの数値に差は出るだろうか](https://wings.hatenablog.com/entry/AstroMPAvSPA)

## Folder Map

```
src/
├─ _global/
│ ├─ contexts/
│ ├─ lib/
│ ├─ styles/
│ ├─ types/
├─ _test/
├─ components/
│ ├─ features/
│ │ ├─ Highlight/
│ ├─ router-head/
│ ├─ routes/
│ │ ├─ _data/
│ │ ├─ _models/
│ │ ├─ _parts/
│ │ ├─ archives/
│ │ │ ├─ _data/
│ │ │ ├─ _models/
│ │ │ ├─ _parts/
│ │ ├─ error/
│ │ ├─ types/
│ │ │ ├─ _data/
│ │ │ ├─ _models/
│ │ │ ├─ _parts/
│ ├─ shared/
│ │ ├─ Sections/
│ │ ├─ Typography/
│ │ ├─ Utils/
├─ routes/
│ ├─ archives/
│ ├─ types/
```
