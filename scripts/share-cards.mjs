import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";

const portrait = (await readFile("src/app/dario-turin.webp")).toString("base64");
const cards = [
  ["portfolio", "Dario Turin", "Software & Database Developer", "Tulsa, Oklahoma"],
  ["es", "Dario Turin", "Desarrollador de software<br>y bases de datos", "Tulsa, Oklahoma"],
  ["instaverse", "Instaverse", "Photo sharing with React<br>and MongoDB", "Dario Turin · Full stack"],
  ["best-online-shop", "Best Online Shop", "A full-stack storefront<br>built with the MERN stack", "Dario Turin · Full stack"],
  ["inventory-reservations", "Inventory<br>reservations", "Oracle SQL and PL/SQL", "Dario Turin · Design study"],
];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [slug, heading, subtitle, caption] of cards) {
    await page.setContent(`<style>
      body{margin:0;background:radial-gradient(circle at 84% 28%,#642e42,#20161e 60%);color:#fff8ef;
        font:26px Arial;padding:68px 74px}
      header{color:#f0b8b7;letter-spacing:5px;font-weight:bold}
      main{height:420px;display:flex;align-items:center;justify-content:space-between}
      img{width:336px;border-radius:100%;border:7px solid #e7bfb1}
      h1{font:bold 82px/1.04 Georgia,serif;letter-spacing:-3px;margin:0 0 23px}
      section{font:36px/1.3 Arial}
      footer{border-top:1px solid #b67885;padding-top:24px;color:#f0b8b7}
    </style><header>DJTURIN.DEV</header><main><section><h1>${heading}</h1>${subtitle}</section>
    <img src="data:image/webp;base64,${portrait}"></main><footer>${caption}</footer>`);
    await page.screenshot({ path: `public/share/${slug}.jpg`, quality: 91 });
  }
} finally {
  await browser.close();
}
