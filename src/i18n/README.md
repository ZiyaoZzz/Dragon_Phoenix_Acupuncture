# 多语言系统使用指南

## 语言由网址决定

| 网址 | 语言 |
|---|---|
| `/physicians` | 英文（无前缀） |
| `/es/physicians` | 西班牙文 |
| `/zh/physicians` | 中文 |

网址是唯一的依据，不看 localStorage，也不看浏览器语言。只有一个例外：访客第一次打开**英文**网址时，
如果他们之前在语言切换器里选过西语/中文（或者从没选过、但浏览器语言是西语/中文），会被送到同一页的
`/es` 或 `/zh` 版本（见 `src/main.tsx` 的 `resolveInitialLanguage`）。搜索引擎爬虫是英文浏览器、
没有保存的选择，所以总是拿到它请求的那个网址。

## 文件

```
src/i18n/
├── paths.ts          # 语言列表、网址 <-> 语言换算（splitLocale / localizePath）
├── index.ts          # i18next 初始化；按语言加载翻译（initI18n / activateLanguage / preloadLanguage）
├── locales/          # 每种语言一个入口，把该语言所有 *.<lang>.json 打包成一个按需加载的文件
├── localeContext.ts  # useLocale()：当前网址的语言；useLocalizePath()：给路径加语言前缀
├── LocaleLayout.tsx  # 包住每种语言下的所有页面，切换 i18n 语言
└── LocalizedLink.tsx # LocalizedLink / LocalizedNavigate：站内链接一律用它们
```

## 写站内链接

一律用 `LocalizedLink`，`to` 写**不带语言前缀**的路径，前缀会自动加上：

```tsx
import { LocalizedLink } from '../../i18n/LocalizedLink';

<LocalizedLink to="/physicians#top">…</LocalizedLink>   // 在 /es 页面上会变成 /es/physicians#top
```

直接从 `react-router-dom` 引入 `Link` / `NavLink` / `Navigate` 会被 ESLint 拦下。需要在代码里跳转时，
用 `useLocalizePath()` 把路径转好再传给 `navigate()`。

## 添加翻译

翻译文件放在组件旁边的 `translations/` 文件夹里，文件名是 `<命名空间>.<语言>.json`，三种语言都要有：

```
src/common/myComponent/
├── index.tsx
└── translations/
    ├── myComponent.en.json
    ├── myComponent.es.json
    └── myComponent.zh.json
```

不需要注册，构建时自动收进对应语言的包里。组件里这样用：

```tsx
const { t } = useTranslation('myComponent');
t('title');
```

每种语言单独加载，没有英文兜底包。所以 **es 和 zh 必须有 en 的每一个 key**：
`scripts/check-translations.mjs` 在每次 `npm run build` 之前检查，缺了就构建失败，并列出缺哪些 key。
