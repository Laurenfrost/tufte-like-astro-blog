declare module 'virtual:astro-tufte/config' {
  export interface NavItem {
    href: string;
    label: string;
  }

  export interface LinkItem {
    name: string;
    url: string;
    description?: string;
    /** The site is gone: its address is struck through and it isn't linked. */
    dead?: boolean;
  }

  export type FooterIcon =
    | 'github'
    | 'email'
    | 'x'
    | 'linkedin'
    | 'instagram'
    | 'youtube'
    | 'bilibili'
    | 'telegram'
    | 'rss'
    | 'website';

  export interface FooterLink {
    href: string;
    label: string;
    /** Glyph set before the label. */
    icon?: FooterIcon;
  }

  export interface TufteSite {
    title: string;
    tagline: string;
    description: string;
    lang: string;
    locale: string;
    favicon: string;
    nav: NavItem[];
    footer: {
      links: FooterLink[];
      credit: boolean;
      copyright: string | string[];
      /** Glyph before the copyright: '©' or the Creative Commons mark. */
      copyrightIcon: 'copyright' | 'cc';
    };
    home: { intro: string[] };
    links: LinkItem[];
    text: {
      recentPosts: string;
      archiveTitle: string;
      archiveCount: string;
      archiveCategoryCount: string;
      categoriesTitle: string;
      categoriesAll: string;
      linksTitle: string;
      linksIntro: string;
      contents: string;
    };
    katexCss: string;
  }

  export const site: TufteSite;
  export default site;
}
