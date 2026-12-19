# Ruxin Website SEO Roadmap

*Last updated: 11 December 2026*

## In simple terms

SEO (search engine optimisation) is everything that helps people find Ruxin on Google.

This document records three things:

- What is already done.
- What should be done next, in priority order, and who does it.
- The rules that keep the foundation healthy when the site changes.

Nothing here can guarantee a ranking. Google decides. The work below improves the chances and removes the things that hold the site back. Expect results in weeks, not days, and keep working on it after launch.

Tags used below: **[Owners]** needs a company Google/Cloudflare account or business decisions. **[Developer]** needs a code change and redeploy. **[Anyone]** can be done from a browser. Effort: **S** (under an hour), **M** (a day or two), **L** (a week or more).

---

## 1. What is already in place (as of 11 December 2026)

| Area | Status |
|---|---|
| Page head | Title, description, canonical address, social-share tags and structured business data (name, address, phone, map pin, services) in `index.html` |
| Per-page titles | Home, Events, Careers, every event and every job set their own title, description and canonical address (`lib/seo.ts`). Unknown addresses show a "not found" page marked `noindex` |
| `robots.txt` | The public site allows crawling and points to the sitemap. Applicant CV files are kept out of search results |
| Sitemap | `https://ruxinconsulting.com/sitemap.xml` is built by the API from the CMS, so new events and jobs are listed automatically |
| Admin CMS | Hidden from Google with a `noindex` tag and an `X-Robots-Tag` header on `cms.ruxinconsulting.com`. It publishes no sitemap |
| One address | Only `https://ruxinconsulting.com` is the real site. `www` redirects to it (Cloudflare rule). The raw IP address and `localhost` are sent with `noindex` |
| Google Search Console | URL-prefix property for `https://ruxinconsulting.com/` verified (DNS TXT record on the root domain), sitemap submitted, home page indexing requested |
| Google Business Profile | Owner instructions written (`Ruxin-Google-Business-Profile-Instructions.md`). **Claiming and verifying it is still with the owners** |

---

## 2. Roadmap

### Phase A: first 30 days

**A1. Finish the Google Business Profile. [Owners] S**
This is the single biggest help for searches for the company name, because it is what produces the business card beside the results. After it is verified:
- Complete every field, add real photos, and add the website `https://ruxinconsulting.com`.
- Ask real clients to leave Google reviews. Reply to every review. Never buy reviews.
- Post an update when there is news or an event.
- Add a second Owner so access is never lost.

**A2. Watch Search Console every week. [Anyone] S**
- *Pages*: how many pages Google has indexed, and the reasons for any that are not.
- *Performance*: impressions, clicks, and the searches people used. After a few weeks this shows which topics to write about.
- *Sitemaps*: the status should stay **Success**.
- If the site is still not indexed after about three weeks, look at URL Inspection → View crawled page, and ask the developer to investigate.
- Also import the site into **Bing Webmaster Tools** (bing.com/webmasters). It has an "Import from Google Search Console" button. Bing feeds DuckDuckGo and Yahoo.

**A3. Make the pages faster. [Developer] M**
Speed is a ranking factor and mobile visitors in particular give up on slow pages. Known heavy items:
- The hero video transfers about **9 MB**. Re-encode it as an H.264 MP4, around 720p to 1080p, with no audio track, and aim for roughly 3 MB or less for a looping background. Consider not loading the video on small screens or slow connections.
- Some team photos are PNG files of about **1.4 MB** each. Convert photos to WebP (or AVIF), resize them to the size they are shown at, and keep PNG for logos only.
- Make sure only images above the fold load eagerly.
- Measure with **PageSpeed Insights** (pagespeed.web.dev) on mobile, before and after. Targets: Largest Contentful Paint 2.5 s or less, Interaction to Next Paint 200 ms or less, Cumulative Layout Shift 0.1 or less.

**A4. Use one exact company address everywhere. [Owners + Developer] S**
The address is written three different ways today: `Rwanda St, Addis Ababa` (code default and production CMS), `Rwanda Street, Bole` (structured data), and `Bole, Rwanda street, Addis Ababa` (staging CMS). Owners pick one wording, then use it in: CMS Company → Location, the structured data in `index.html`, the Google Business Profile, and every directory. Search engines trust a business more when its name, address and phone match everywhere.

**A5. Create the social profiles. [Owners → Developer] S**
Create a LinkedIn company page and a Facebook page (add others the team will actually maintain), link both back to the website, then enter them in CMS → Company → Socials. The developer then adds them to the `sameAs` list in the structured data in `index.html`, which helps Google connect the profiles to the website.

### Phase B: months 2 to 3

**B1. Give each service its own page. [Developer, with Owners writing the text] L**
Today all five services live as sections of the home page, so Google cannot rank them for their own searches (for example "customs clearing Ethiopia" or "recruitment agency Addis Ababa"). For each service:
- A page of its own, such as `/services/customs-clearing`, with a unique title, description and one H1.
- Real, specific content of a few hundred words: what the service covers, the process, who it is for, common questions, and a contact call to action.
- Links to it from the home page and navigation.
- Add it to the sitemap (`cms/ruxin-consulting-cms/server/sitemap.ts`) and set its title with `usePageMeta`.
- The service ids in the CMS (`consulting`, `logistics`, and so on) are not good URL words. Add a proper `slug` field.

**B2. Publish the Insights section. [Developer + Owners] L**
An Insights section already exists in the CMS and in the code (`components/site/insights.tsx`), but nothing on the live site shows it. Give each article its own address (`/insights/<slug>`), a title and description, a published date, and add them to the sitemap. Useful topics for foreign investors are practical guides: setting up a business in Ethiopia, the investment licensing process, customs clearing steps, hiring and work permits. Write only what the team can stand behind, and keep the facts current.

**B3. Add job and event structured data. [Developer] M**
- *Jobs* can appear in Google's job search. Google requires a **posted date**, which the CMS does not store yet. Add `postedAt` and `closesAt` fields to each job. That also lets closed jobs disappear from the site and sitemap automatically.
- *Events* need a name, start date and location, all of which we already have.
- Test pages with Google's **Rich Results Test** (search.google.com/test/rich-results). Valid markup makes a page eligible for extra features but does not guarantee them.

**B4. Fix link previews for individual events and jobs. [Developer] M**
WhatsApp, LinkedIn, Facebook and Telegram do not run JavaScript, so a shared event or job link shows the generic home-page card. Options, in rising effort: a small Cloudflare Worker that inserts per-page tags using data from the API, pre-rendering those pages at build time, or server-side rendering.

### Phase C: strategic decisions, later

**C1. Language versions. [Owners decide, Developer builds] L**
The site has English, Amharic and Chinese, but all share one web address and switch with a button, so Google only sees English. To be found in Amharic or Chinese searches each language needs its own addresses (`/am/...`, `/zh/...`), translated titles and descriptions, and `hreflang` tags. Decide based on which audience matters, for example investors searching in Chinese.

**C2. Pre-rendering or server-side rendering. [Developer] L**
The site is built in the visitor's browser. Google can handle that, but it is slower and less reliable than pages delivered ready-made. Check it: in Search Console, URL Inspection → View tested page should show all the page text and images. If content is missing or pages stay unindexed for weeks, pre-render the public pages (or move to a server-rendering framework). Not needed today.

**C3. Links from other websites. [Owners] ongoing**
Links from respected sites are one of the strongest signals. Realistic sources: clients and partners (several are already shown on the site), Ethiopian business directories and chambers (for example 2merkato), investment promotion and industry bodies the firm qualifies to join, LinkedIn, press coverage of events, and guest articles. Avoid paid link schemes and low-quality directory spam, which can do harm.

**C4. HTTPS hardening. [Owners or Developer] S**
In Cloudflare → SSL/TLS → Edge Certificates, "Always Use HTTPS" is already working. Consider enabling **HSTS** once you are sure every address (main site, `cms`, `www`) works over HTTPS, and start with a short duration, because it is hard to undo. If a Content-Security-Policy is ever added, test it carefully: a wrong one can silently break the map and the video.

---

## 3. When you change the site, also do this

| If you... | Then also... |
|---|---|
| Add, edit or remove an event or job in the CMS | Nothing for search: the sitemap updates itself. A removed item's old address shows a "not found" page marked `noindex`, and Google drops it over time |
| Add a new public page | Give it `usePageMeta` (title, description, path), add it to `server/sitemap.ts`, link to it from other pages, then request indexing in Search Console |
| Change the company name, phone, address or hours | Update CMS → Company, the **structured data in `index.html`** (it is fixed text and does not follow the CMS), the Google Business Profile and any directories. Rebuild and redeploy the website |
| Change the domain name | Set `VITE_SITE_URL` when building the website and `SITE_URL` on the API; update `index.html` (canonical, share tags, structured data), the `Sitemap:` line in `public/robots.txt` and the Cloudflare redirect; verify the new property in Search Console |
| Change the share-preview image | Update `og:image` in `index.html` (1200×630 px is ideal), then refresh the cached preview with Facebook's Sharing Debugger and LinkedIn's Post Inspector |
| Change a static file such as `robots.txt` | Purge that URL in Cloudflare (Caching → Configuration → Custom Purge). A stale copy was served once already |
| Edit the Map embed URL in the CMS | Paste the **full** Google place link (it contains `!3d…!4d…` coordinates). A short `maps.app.goo.gl` link has no coordinates, so the map falls back to the address card |
| Use the Website field in the CMS | Always `https://ruxinconsulting.com`, never the `www` address |

## 4. Things never to do

1. Do not add `Disallow: /api/` or `Disallow: /uploads/` to the public `robots.txt`. The page loads its text and media from those paths, and Google must be able to fetch them.
2. Do not put `Disallow: /` in the CMS `robots.txt`. A blocked crawler can never see the `noindex` instruction. Keep the `noindex` header and tag. For a stronger lock, put Cloudflare Access in front of the CMS.
3. Do not delete the DNS TXT record used to verify Search Console.
4. Do not submit the CMS to Search Console, directories, or anywhere else.
5. Do not add `noindex` to the public site. The IP/localhost rule in the website `nginx.conf` should never affect the real domain (see the health check below).
6. Do not put keywords in the Google Business Profile name. Do not create a second listing.
7. Do not buy reviews or links.

## 5. Monitoring schedule

| When | What |
|---|---|
| Weekly for the first two months | Search Console: Pages, Performance, Sitemaps. Search `site:ruxinconsulting.com`, then `Ruxin Consulting` |
| Monthly | PageSpeed Insights (mobile) for the home page and one inner page. Business Profile insights, new reviews, broken links, and check the CMS content is still current |
| Every three months | Read the Performance search terms and pick topics for new content. Review links from other sites, update photos and hours, and run the health check |

## 6. Quick health check

Run these from any computer or the server. Expected results are in the comments.

```bash
curl -s https://ruxinconsulting.com/robots.txt | head -5              # plain text, not HTML
curl -s https://ruxinconsulting.com/sitemap.xml | grep -c "<loc>"     # number of listed pages
curl -sI https://ruxinconsulting.com/ | grep -i x-robots-tag          # must print NOTHING
curl -sI https://cms.ruxinconsulting.com/ | grep -i x-robots-tag      # noindex, nofollow, noarchive
curl -sI https://www.ruxinconsulting.com/ | head -3                   # 301, location: https://ruxinconsulting.com/
```

If the third command prints anything, the public site is hiding itself from Google. Fix it immediately.

## 7. Facts that must match everywhere

| Item | Value |
|---|---|
| Business name | Ruxin Consulting |
| Address | **Decide one wording** (see A4) |
| Phone | +251 988 987 777 |
| Email | ruxinconsulting@gmail.com |
| Website | https://ruxinconsulting.com |
| Map pin | 8.9913286, 38.7790575 (Google place ID `0x164b85ea367df1a9:0x71eaf705c5b7e08e`) |

Use these in: the CMS Company screen, the structured data in `index.html`, the Google Business Profile, social profiles and directories.

## 8. Known limits

- The structured data in `index.html` is fixed text. CMS edits to company details do not update it (see section 3).
- A deleted event or job answers with a normal page marked `noindex`, not a true "404". Google treats it as a "soft 404" and drops it over time.
- Link previews for individual events and jobs show the generic card (see B4).
- Only English is indexed (see C1).
- The sitemap leaves out "last modified" dates on purpose, because every CMS edit touches the same content document and the dates would be wrong for most pages.

## 9. Related housekeeping (not SEO)

- **Applicant CVs are not access-controlled.** They are stored as `/uploads/<random-id>.pdf` and can be opened by anyone who has the link, and Cloudflare may cache them publicly. The `robots.txt` rule only keeps them out of search results. The proper fix is to serve CV files only to a signed-in HR or admin user.

## 10. Where things live in the code

| What | Where |
|---|---|
| Static page head and structured data | `ruxin-consulting-website-react/index.html` |
| Per-page title, description and canonical address | `ruxin-consulting-website-react/lib/seo.ts` (`SITE_URL`, `usePageMeta`) |
| Robots file (public site) | `ruxin-consulting-website-react/public/robots.txt` |
| Sitemap builder and route | `cms/ruxin-consulting-cms/server/sitemap.ts`, `server/routes/sitemap.ts` |
| Sitemap proxy, IP `noindex` rule | `ruxin-consulting-website-react/nginx.conf` |
| CMS `noindex` header and robots file | `cms/ruxin-consulting-cms/nginx.conf`, `public/robots.txt`, `index.html` |
| Map | `lib/map.ts`, `components/site/location-map.tsx` |

## Useful tools

- Google Search Console: search.google.com/search-console
- Google Business Profile: business.google.com
- PageSpeed Insights: pagespeed.web.dev
- Rich Results Test: search.google.com/test/rich-results
- Bing Webmaster Tools: bing.com/webmasters
