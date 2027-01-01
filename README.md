# Nishchay Joshi

My personal website, with my portfolio and blogs about the projects I build.

**Live at [nishchay-joshi-portfolio.vercel.app](https://nishchay-joshi-portfolio.vercel.app)**

| Page | What's there |
| --- | --- |
| [`/`](https://nishchay-joshi-portfolio.vercel.app) | Home |
| [`/portfolio`](https://nishchay-joshi-portfolio.vercel.app/portfolio) | About me, tech stack, projects and interests |
| [`/blogs`](https://nishchay-joshi-portfolio.vercel.app/blogs) | All blog posts |
| `/blogs/<name>` | One blog post |

## Built with

- React, TypeScript and Vite
- Tailwind CSS
- React Router for the pages
- react-markdown and highlight.js for blog posts
- Vercel for hosting, plus one serverless function that reads my pinned GitHub repositories

## Running it locally

Needs Node.js 22.22 or newer.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site locally, including draft posts |
| `npm run build` | Checks types and blog posts, then builds the site |
| `npm run preview` | Serves the built site, without drafts |
| `npm run lint` | Runs ESLint |

## Updating the portfolio

- **Projects** come from the repositories pinned on my GitHub profile. To change
  how one is shown, edit its entry in `src/data/projects.ts`.
- **Everything else** (about, tech stack, interests, music and links) is in `src/data`.
- **Resume:** replace `public/resume.pdf`.

## Writing a blog

Posts are Markdown files in `src/content/blogs`, so only people who can push to
this repository can publish. The file name is the address: `port-master.md`
becomes `/blogs/port-master`.

1. Create `src/content/blogs/<name>.md`, starting with the post's details:

   ```md
   ---
   title: Port Master
   description: One or two sentences shown in the list and under the title.
   date: 2027-01-01
   tech: TypeScript, React
   github: https://github.com/nishchay-joshi/port-master
   draft: true
   ---

   Write the post here.
   ```

   `tech`, `github` and `draft` are optional.

2. Preview it with `npm run dev`. Drafts show up there but not on the live site.
3. Remove `draft: true`, commit and push.

Put images in `public/images/blogs` and use them as `![Description](/images/blogs/name.png)`.
A missing or invalid detail fails `npm run build` with the file name and the reason.
