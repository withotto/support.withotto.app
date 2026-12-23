import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";
import starlightImageZoom from "starlight-image-zoom";
import starlightLinksValidator from "starlight-links-validator";
import tailwindcss from "@tailwindcss/vite";
import { unified } from "@astrojs/markdown-remark";

// https://astro.build/config
export default defineConfig({
  output: "static",
  site: "https://support.withotto.app",
  adapter: netlify(),

  // starlight-image-zoom does not yet support Astro 7's default Sätteri
  // Markdown processor, so pin the classic unified() (remark/rehype) pipeline.
  // Revert to Astro's default once the plugin adds Sätteri support:
  // https://github.com/HiDeoo/starlight-image-zoom/issues/63
  markdown: {
    processor: unified(),
  },

  integrations: [
    starlight({
      // Astro's own checker validates the page a link points at, but not the
      // #fragment, so a heading rename leaves links that fail silently for the
      // reader. This fails the build instead.
      plugins: [starlightImageZoom(), starlightLinksValidator()],
      customCss: ["./src/styles/global.css", "./src/styles/brand.css"],
      title: "With Otto support",
      logo: {
        light: "./src/assets/logo-light.svg",
        dark: "./src/assets/logo-dark.svg",
        replacesTitle: true,
      },
      favicon: "/favicons/favicon.svg",
      head: [
        {
          tag: "link",
          attrs: {
            rel: "icon",
            type: "image/png",
            href: "/favicons/favicon-96x96.png",
            sizes: "96x96",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "shortcut icon",
            href: "/favicons/favicon.ico",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "apple-touch-icon",
            href: "/favicons/apple-touch-icon.png",
            sizes: "180x180",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "apple-mobile-web-app-title",
            content: "With Otto",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "manifest",
            href: "/favicons/site.webmanifest",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "sitemap",
            href: "/sitemap-index.xml",
          },
        },
      ],
      sidebar: [
        {
          label: "Capture",
          items: [
            {
              label: "Overview",
              slug: "capture",
            },
            {
              label: "Getting started",
              items: [
                {
                  label: "Overview",
                  slug: "capture/getting-started",
                },
                {
                  label: "Configuring clients",
                  slug: "capture/getting-started/configuring-clients",
                },
                {
                  label: "Submitting documents",
                  slug: "capture/getting-started/submitting-documents",
                },
                {
                  label: "WhatsApp submission",
                  slug: "capture/getting-started/whatsapp-submission",
                },
                {
                  label: "Client submission page",
                  slug: "capture/getting-started/client-submission-page",
                },
                {
                  label: "Client app",
                  slug: "capture/getting-started/client-app",
                },
              ],
            },
            {
              label: "Otto Capture app",
              badge: "New",
              items: [
                {
                  label: "Overview",
                  slug: "capture/app",
                },
                {
                  label: "Signing in",
                  slug: "capture/app/signing-in",
                },
                {
                  label: "Sending documents",
                  slug: "capture/app/sending-documents",
                },
                {
                  label: "Signing out and deleting your details",
                  slug: "capture/app/your-details",
                },
              ],
            },
            {
              label: "Missing receipts",
              items: [
                {
                  label: "Overview",
                  slug: "capture/missing-receipts",
                },
                {
                  label: "Importing from Xero",
                  slug: "capture/missing-receipts/xero",
                },
                {
                  label: "Importing from QuickBooks Online",
                  slug: "capture/missing-receipts/quickbooks",
                },
                {
                  label: "Importing from FreeAgent",
                  slug: "capture/missing-receipts/freeagent",
                },
                {
                  label: "Client missing receipts page",
                  slug: "capture/missing-receipts/client-page",
                },
              ],
            },
            {
              label: "Accounting platforms",
              items: [
                {
                  label: "Connecting your accounting platform",
                  slug: "capture/platforms/connecting-your-accounting-platform",
                },
                {
                  label: "Xero",
                  slug: "capture/platforms/xero",
                },
                {
                  label: "QuickBooks Online",
                  slug: "capture/platforms/quickbooks",
                },
                {
                  label: "FreeAgent",
                  slug: "capture/platforms/freeagent",
                },
              ],
            },
            {
              label: "Guides",
              items: [
                {
                  label: "How Capture processes documents",
                  slug: "capture/guides/processing",
                },
                {
                  label: "Reviewing and publishing",
                  slug: "capture/guides/reviewing",
                },
                {
                  label: "Auto-publish",
                  slug: "capture/guides/auto-publish",
                  badge: "New",
                },
                {
                  label: "Data flow",
                  slug: "capture/guides/data-flow",
                },
                {
                  label: "Organisation settings",
                  slug: "capture/guides/organisation-settings",
                },
                {
                  label: "Custom email domain",
                  slug: "capture/guides/custom-email-domain",
                },
              ],
            },
            {
              label: "FAQ",
              slug: "capture/faq",
            },
          ],
        },
        {
          label: "Bank Rec",
          collapsed: true,
          items: [
            {
              label: "Getting started",
              items: [
                {
                  label: "Onboarding",
                  slug: "bank-rec/getting-started/onboarding",
                },
                {
                  label: "Making the most of your trial",
                  slug: "bank-rec/getting-started/making-the-most-of-your-trial",
                },
                {
                  label: "Giving Otto access to your clients",
                  slug: "bank-rec/getting-started/giving-otto-access-to-your-clients",
                },
              ],
            },
            {
              label: "Guides",
              items: [
                {
                  label: "Bank rules",
                  slug: "bank-rec/guides/bank-rules",
                },
                {
                  label: "SmartMatch",
                  slug: "bank-rec/guides/smartmatch",
                },
                {
                  label: "GuidedMatch",
                  slug: "bank-rec/guides/guidedmatch",
                },
                {
                  label: "Feedback",
                  slug: "bank-rec/guides/feedback",
                },
                {
                  label: "What can be reconciled?",
                  slug: "bank-rec/guides/what-can-be-reconciled",
                },
                {
                  label: "How does Otto decide what to reconcile?",
                  slug: "bank-rec/guides/how-does-otto-decide-what-to-reconcile",
                },
              ],
            },
            {
              label: "The portal",
              items: [
                {
                  label: "Dashboard",
                  slug: "bank-rec/portal/dashboard",
                },
                {
                  label: "Clients",
                  slug: "bank-rec/portal/clients",
                },
                {
                  label: "Reconciliation report",
                  slug: "bank-rec/portal/reconciliation-report",
                },
                {
                  label: "Practice and client settings",
                  slug: "bank-rec/portal/settings",
                },
                {
                  label: "User management",
                  slug: "bank-rec/portal/user-management",
                },
                {
                  label: "Your settings",
                  slug: "bank-rec/portal/user-profile",
                },
                {
                  label: "Securing your account",
                  slug: "bank-rec/portal/securing-your-account",
                },
                {
                  label: "Billing",
                  slug: "bank-rec/portal/billing",
                },
              ],
            },
          ],
        },
      ],
      components: {
        Footer: "./src/components/Footer.astro",
      },
    }),
    sitemap({
      lastmod: new Date(),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
