// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Azure Local',
  tagline:
    'Cloud Infrastructure for distributed locations enabled by Azure Arc',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://azurelocal.cloud',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'AzureLocal', // Usually your GitHub org/user name.
  projectName: 'azurelocal.github.io', // Usually your repo name.

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Click-to-zoom viewer for the ZTP diagrams (src/clientModules/imageZoom.js).
  clientModules: ['./src/clientModules/imageZoom.js'],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Phase 02 manual tasks moved into manual-installation/ on 2026-11-06.
        redirects: [
          'task-01-delete-and-recreate-virtual-disk-on-dell-boss-card',
          'task-02-mount-and-verify-dell-gold-image-iso',
          'task-03-manual-os-installation',
          'task-04-verify-os-deployment',
        ].map((page) => ({
          from: `/docs/implementation/04-cluster-deployment/phase-02-os-installation/${page}`,
          to: `/docs/implementation/04-cluster-deployment/phase-02-os-installation/manual-installation/${page}`,
        })).concat([
          // Disconnected operations became its own docs section.
          {
            from: '/docs/operations/disconnected-operations-on-azure-local',
            to: '/docs/disconnected-operations/disconnected-operations-on-azure-local',
          },
          // The Multi-Site Planning page was removed (not needed).
          {
            from: '/docs/planning/04-multi-site-planning',
            to: '/docs/planning/',
          },
          // The SBE update import became Task 11 of Phase 06 (Task 10 is external storage hybrid).
          {
            from: '/docs/implementation/04-cluster-deployment/phase-06-post-deployment/task-10-sbe-update-import',
            to: '/docs/implementation/04-cluster-deployment/phase-06-post-deployment/task-11-sbe-update-import',
          },
        ]).concat(
          // Appendix letters were renumbered with no gaps (H and L were missing).
          [
            ['i-dell-config', 'h-dell-config'],
            ['j-fortinet-config', 'i-fortinet-config'],
            ['k-opengear-config', 'j-opengear-config'],
            ['m-dell-os10-maintenance', 'k-dell-os10-maintenance'],
            ['n-fortinet-firewall-maintenance', 'l-fortinet-firewall-maintenance'],
            ['o-opengear-maintenance', 'm-opengear-maintenance'],
            ['p-fc-fabric', 'n-fc-fabric'],
            ['q-fc-maintenance', 'o-fc-maintenance'],
          ].map(([from, to]) => ({
            from: `/docs/implementation/appendices/appendix-${from}`,
            to: `/docs/implementation/appendices/appendix-${to}`,
          })),
        ).concat(
          // The automated OS configuration pages moved to the Automation guide (D19).
          [
            'automated-os-configuration',
            'how-the-run-works',
            'which-method-then-os-configuration',
          ].map((page) => ({
            from: `/docs/implementation/04-cluster-deployment/phase-03-os-configuration/${page}`,
            to: `/docs/automation/03-automation-guides/os-configuration/${page}`,
          })),
        ),
        // Docs used to be versioned (2411 and next). Keep the old URLs working.
        createRedirects(existingPath) {
          if (existingPath === '/docs' || existingPath.startsWith('/docs/')) {
            const rest = existingPath.slice('/docs'.length);
            return ['/docs/2411' + rest, '/docs/next' + rest];
          }
          return undefined;
        },
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          numberPrefixParser: false,
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/AzureLocal/',
          exclude: ['**/*.drawio'],
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: 'https://github.com/AzureLocal/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/image-zoom.css'],
        },
        gtag: {
          trackingID: 'G-2D9XDHSXJW',
          anonymizeIP: true,
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/azure-local-social-card.jpg',
      navbar: {
        title: 'Azure Local',
        logo: {
          alt: 'Azure Local Logo',
          src: 'img/azurelocal.png',
        },
        items: [
          {
            to: '/docs/',
            position: 'left',
            label: 'Docs',
          },
          { to: '/working', label: 'Blog', position: 'left' },
          { to: '/working', label: 'Demos', position: 'left' },
          { href: 'https://azurelocal.cloud/azurelocal-training/', label: 'Training', position: 'left', title: 'Azure Local training and learning paths' },
          { to: '/working', label: 'News', position: 'left' },
          { to: '/working', label: 'Events', position: 'left' },
          {
            type: 'dropdown',
            label: 'Tools',
            position: 'left',
            items: [
              { type: 'html', value: '<strong>Plan and assess</strong>' },
              { label: 'Surveyor', href: 'https://azurelocal.cloud/azurelocal-surveyor/', title: 'S2D capacity planning and workload sizing' },
              { label: 'Trailwright', href: 'https://azurelocal.cloud/azurelocal-trailwright/', title: 'Platform configuration and deployment design' },
              { label: 'Ranger', href: 'https://azurelocal.cloud/azurelocal-ranger/', title: 'Read-only discovery, documentation, audit and reporting' },
              { type: 'html', value: '<strong>Deploy</strong>' },
              { label: 'Zero Touch Provisioning (ZTP)', href: 'https://azurelocal.cloud/azurelocal-ztp/', title: 'Simplified machine provisioning automation using BMC and Redfish' },
              { label: 'Beacon', href: 'https://azurelocal.cloud/azurelocal-beacon/', title: 'Pre-deployment endpoint, network and hardware readiness checks' },
              { label: 'Toolkit', href: 'https://azurelocal.cloud/azurelocal-toolkit/', title: 'Platform automation, variable registry and IaC lifecycle' },
              { label: 'Sonar', href: 'https://azurelocal.cloud/azurelocal-sonar/', title: 'Real-time monitor for Azure Local deployments' },
              { label: 'Custom Images', href: 'https://azurelocal.cloud/azurelocal-custom-images/', title: 'Hardened golden VM image pipelines with Packer and Azure Image Builder' },
              { type: 'html', value: '<strong>Operate and test</strong>' },
              { label: 'Load Testing Framework', href: 'https://azurelocal.cloud/azurelocal-loadtools/', title: 'FIO, HammerDB, iPerf and VMFleet benchmarking' },
              { label: 'S2D Cartographer', href: 'https://azurelocal.cloud/azurelocal-s2d-cartographer/', title: 'Storage Spaces Direct inventory, capacity analysis and health' },
            ],
          },
          {
            type: 'dropdown',
            label: 'Solutions',
            position: 'left',
            items: [
              { type: 'html', value: '<strong>Workloads and services</strong>' },
              { label: 'Azure Virtual Desktop', href: 'https://azurelocal.cloud/azurelocal-avd/', title: 'Azure Virtual Desktop on Azure Local' },
              { label: 'AKS on Azure Local', href: 'https://azurelocal.cloud/azurelocal-aks/', title: 'IaC and automation for AKS on Azure Local' },
              { label: 'IoT Operations', href: 'https://azurelocal.cloud/azurelocal-iot/', title: 'Azure IoT Operations on Azure Local' },
              { label: 'Azure App Services', to: '/docs/azure-services/app-services-on-azure-local', title: 'App Service on Azure Arc-enabled Kubernetes' },
              { label: 'Machine Learning and AI', to: '/docs/azure-services/ml-ai-on-azure-local', title: 'ML and AI workloads on Azure Local' },
              { label: 'SQL Managed Instance', to: '/docs/azure-services/sql-managed-instance-on-azure-local', title: 'SQL Managed Instance enabled by Azure Arc' },
              { label: 'SQL High Availability', href: 'https://azurelocal.cloud/azurelocal-sql-ha/', title: 'Highly available SQL Server (FCI or AG) on Azure Local' },
              { label: 'SOFS and FSLogix', href: 'https://azurelocal.cloud/azurelocal-sofs-fslogix/', title: 'Scale-Out File Server for FSLogix profile containers' },
              { type: 'html', value: '<strong>Operations and governance</strong>' },
              { label: 'Monitoring', href: 'https://azurelocal.cloud/azurelocal-monitoring/', title: 'Azure Monitor, Prometheus, Grafana and log aggregation' },
              { label: 'Business continuity and DR', href: 'https://azurelocal.cloud/azurelocal-bcdr/', title: 'Azure Site Recovery and Azure Backup runbooks' },
              { label: 'Cost Management', href: 'https://azurelocal.cloud/azurelocal-cost/', title: 'Chargeback, showback, rightsizing and cost reporting' },
              { label: 'Governance', href: 'https://azurelocal.cloud/azurelocal-governance/', title: 'Azure Policy, security baselines, RBAC and CIS automation' },
              { label: 'Disconnected Operations', to: '/docs/disconnected-operations', title: 'Running Azure Local with limited or no connectivity' },
            ],
          },
          {
                type: 'dropdown',
                label: 'More',
                position: 'right',
                items: [
                  {
                label: 'About',
                to: '/about',  // Links to /about page
              },
              {
                label: 'Contact',
                to: '/contact',
              },
              {
                label: 'FAQ',
                to: '/faq',
              },
              {
                label: 'Links',
                to: '/links',
              },
              {
                label: 'Resources',
                to: '/resources',
              },
            ],
          },
          {
            type: 'localeDropdown',
            position: 'right',
            dropdownItemsAfter: [
              {
                to: 'https://my-site.com/help-us-translate',
                label: 'Help us translate',
              },
            ],
          },
          {
            href: 'https://github.com/AzureLocal/',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Introduction',
                to: '/docs/',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Stack Overflow',
                href: 'https://stackoverflow.com/',
              },
              {
                label: 'Discord',
                href: 'https://discordapp.com/',
              },
              {
                label: 'X',
                href: 'https://x.com/',
              },
              {
                label: 'Community Days',
                href: 'https://www.communitydays.org/',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Blog',
                to: '/working',
              },
              {
                label: 'Demos',
                to: '/working',
              },
              {
                label: 'News and Updates',
                to: '/news',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/AzureLocal',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Azure Local. Designed by <a href="https://www.hybridsolutions.cloud" target="_blank">Hybrid Cloud Solutions</a> and built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
