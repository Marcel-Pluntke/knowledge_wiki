import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {getTopicSections} from './topicCatalog';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Knowledge Wiki',
  tagline: 'Documentation, Automation, Test Engineering',
  favicon: 'img/knowledge-wiki-logo-blue-green.png',
  customFields: {topicSections: getTopicSections()},
  staticDirectories: ['static', 'apps/lernhelden/dist'],

  future: {
    v4: true,
  },

  // GitHub Pages (Project Pages)
  url: 'https://Marcel-Pluntke.github.io',
  baseUrl: '/knowledge_wiki/',

  organizationName: 'Marcel-Pluntke',
  projectName: 'knowledge_wiki',
  
  // Optional, but recommended
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'de',
    locales: ['de'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          remarkPlugins: [remarkMath],
          rehypePlugins: [[rehypeKatex, {output: 'mathml', trust: false}]],
          editUrl: 'https://github.com/Marcel-Pluntke/knowledge_wiki/tree/main/',
          routeBasePath: 'docs',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/Marcel-Pluntke/knowledge_wiki/tree/main/',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Knowledge Wiki',
      logo: {
        alt: 'Knowledge Wiki Logo',
        src: 'img/knowledge-wiki-logo-blue-green.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Topics',
        },
        {to: '/tools', label: 'Tools', position: 'left'},
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/lernhelden', label: 'Lernhelden', position: 'left'},
        {to: '/games/lernhelden/?mode=football', label: 'Mathe Fußball', position: 'left'},
        {
          href: 'https://github.com/Marcel-Pluntke/knowledge_wiki',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Topics',
          items: [
            {label: 'Overview', to: '/docs/intro'},
            {label: 'Documentation', to: '/docs/documentation'},
            {label: 'Automation', to: '/docs/automation'},
            {label: 'Test Engineering', to: '/docs/test-engineering'},
          ],
        },
        {
          title: 'Tools & Write',
          items: [
            {label: 'Tools – Übersicht', to: '/tools'},
            {label: 'IEC 61439 Erwärmungs-Umrechner', to: '/tools/erwaermungs-umrechner'},
            {label: 'Wicklungstemperatur-Rechner', to: '/tools/wicklungstemperatur'},
            {label: 'Zyklus-Timer', to: '/tools/zyklus-timer'},
            {label: 'Blog', to: '/blog'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'Repo', href: 'https://github.com/Marcel-Pluntke/knowledge_wiki'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Marcel Pluntke. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
