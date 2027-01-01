# Personal website

React, TypeScript and Tailwind CSS, built with Vite and hosted on Vercel.

| Path            | Page           |
| --------------- | -------------- |
| `/`             | Home           |
| `/portfolio`    | Portfolio      |
| `/blogs`        | All blog posts |
| `/blogs/<name>` | One blog post  |

## Running it

```sh
npm install
npm run dev
```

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
