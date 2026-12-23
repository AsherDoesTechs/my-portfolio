const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://asherdoestechs.github.io/my-portfolio";

export const SITE_URL = rawUrl.replace(/\/+$/, "");

export const SITE_NAME = "Asher Basco";

export const SITE_DESCRIPTION =
  "Portfolio of Asher Basco, a web developer and IT student building responsive web apps, custom systems, and interactive experiences with React, Next.js, TypeScript, PHP, and Java.";