// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import { loadEnv } from 'vite';

import tufte from '@laurenfrost/astro-tufte';

const env = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: cloudflare(),

  integrations: [
    tufte({
      site: {
        title: 'Tufte Style Blog',
        tagline: 'A modern implementation with Astro and Tailwind CSS 探索清晰、优雅的信息呈现方式',
        description: 'A Tufte-style blog with sidenotes',
        lang: 'zh-CN',
        locale: 'zh-CN',
        home: {
          intro: [
            'This blog uses the design principles of Edward Tufte, the statistician and artist who developed the style of presenting data in his classic books. The style emphasizes the use of sidenotes, a wide main column, and careful attention to typography.',
            '这种设计同样适用于中文排版。通过合理的行高设置和字体选择，中西文混排可以达到和谐统一的视觉效果。',
            'さらに日本語も同様に、適切な行間とフォント選択を行うことで、違う言語の混在が美しく調和するデザインを実現できます。',
          ],
        },
        footer: {
          links: [
            { href: 'https://github.com/Laurenfrost/tufte-like-astro-blog', label: 'GitHub', icon: 'github' },
            { href: 'mailto:hello@example.com', label: 'hello@example.com', icon: 'email' },
            { href: 'https://x.com/example', label: 'example', icon: 'x' },
            { href: 'https://space.bilibili.com/1', label: 'bilibili', icon: 'bilibili' },
            { href: 'https://example.com/rss.xml', label: 'RSS', icon: 'rss' },
            { href: 'https://example.com', label: 'example.com', icon: 'website' },
          ],
          copyright: [
            '本博客版权除特别说明和引用内容外，均以知识共享署名 4.0 国际许可协议 (CC BY 4.0) 进行许可。',
            '2026 Tufte Style Blog.',
          ],
          copyrightIcon: 'cc',
        },
        text: {
          linksSubtitle: '朋有り、遠方より来たる、亦た楽しいからずや。',
          linksIntro: '这里是一些我喜欢的网站和朋友们的博客。站点关停的朋友也留在名单上，只是地址划掉了。',
        },
        links: [
          { name: 'Edward Tufte', url: 'https://www.edwardtufte.com/' },
          { name: 'Tufte CSS', url: 'https://edwardtufte.github.io/tufte-css/' },
          { name: '示例友链', url: 'https://example.com/blog/', description: '可选的 description 显示在名字下方。' },
          { name: '已经关停的博客', url: 'https://gone.example.org/', dead: true },
          { name: 'Astro', url: 'https://astro.build/' },
        ],
      },
      images: {
        // Mode A (Worker binding): just the origin.
        baseUrl: env.IMAGE_BASE_URL || 'https://img.example.com',
        // Mode B (custom domain): e.g. "format=auto,quality=80"
        transformOptions: env.IMAGE_TRANSFORM_OPTIONS || undefined,
      },
      // /links is src/pages/links.astro here, to show a page of your own built
      // from the theme's parts (FriendLinks, MarginFigure) in place of the
      // theme's route.
      routes: { links: false },
    }),
  ],
});
