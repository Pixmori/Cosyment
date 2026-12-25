# Cosyment editorial workflow

Cosyment covers AI, technology, the internet, product reviews, future trends and developer notes. Existing project URLs remain public.

Articles live at content/blog/en/<slug>.md or content/blog/zh/<slug>.md. Matching slugs identify translations; untranslated articles are supported.

Required frontmatter: title, description, date (YYYY-MM-DD), category, readingTime. Optional fields: topic (ai, technology, internet, reviews, future, developer), tags (JSON array), featured (true), updated (YYYY-MM-DD), cover (local path or HTTPS URL), coverAlt, sources (JSON array of HTTPS URLs). Existing posts default to developer notes. Use only images you have permission to publish.

Before publishing: verify claims against primary sources; distinguish reporting, testing and opinion; add sources and publication dates; run npm run check:content, npm run lint and npm run build. Review the preview in both languages and on mobile.

Publish on cosyment.com first, then adapt articles for Juejin, Zhihu, CSDN, SegmentFault, WeChat, Dev.to, Hashnode, Medium, Indie Hackers and Substack. Keep canonical links when supported; use UTM parameters to measure referrals, and maintain an editorial tracker outside the public repo. Avoid posting to channels without permission; do not automate external publishing. RSS feeds: /feed.xml and /zh/feed.xml.
