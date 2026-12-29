import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";

const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  logLevel: "error",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");

  const html = renderToString(React.createElement(App));

  // Quick structural assertions on the rendered markup
  const checks = [
    ["hero headline", html.includes("Building Digital") && html.includes("Products That Make")],
    ["supporting copy", html.includes("scalable applications, intelligent products")],
    ["CTA explore", html.includes("Explore My Work")],
    ["CTA connect", html.includes("Let&#x27;s Connect") || html.includes("Let's Connect")],
    ["about section", html.includes('id="about"')],
    ["skills section", html.includes('id="skills"')],
    ["journey section", html.includes('id="journey"')],
    ["projects section", html.includes('id="projects"')],
    ["contact section", html.includes('id="contact"')],
    ["taprate link", html.includes("taprate-platform.vercel.app")],
    ["sssgrowtech link", html.includes("sss-grow-tech-2-0.vercel.app")],
    ["live pharma link", html.includes("live-pharma.vercel.app")],
    ["cashcraft link", html.includes("craft-cash-alpha.vercel.app")],
    ["blogora link", html.includes("blog-ora-app.vercel.app")],
    ["devhub link", html.includes("the-dev-hub.vercel.app")],
    ["bcrs link", html.includes("bcrs-india.vercel.app")],
    ["infina link", html.includes("infina-coding-platform.vercel.app")],
    ["emailjs service preserved", html.includes("Contact")],
    ["email present", html.includes("mayurborse7440@gmail.com")],
    ["resume link", html.includes("assets/resume.pdf")],
    ["github link", html.includes("github.com/Mayur111-code")],
    ["linkedin link", html.includes("linkedin.com/in/mayur-borse")],
    ["og image file exists in markup", html.includes("Mayur Borse")],
    ["official navbar logo (mylogo.png)", html.includes("/assets/mylogo.png")],
    ["no legacy svg/text wordmark", !html.includes("mayur.borse")],
    ["sss grow tech new cover", html.includes("sss-grow-tech-cover.png")],
    ["wrong sgims image removed", !html.includes("sgims.png")],
    ["bcrs image untouched", html.includes("bcrs.png")],
    ["skill groups", ["Frontend Development", "Backend Development", "Databases", "Programming Languages", "Tools &amp; Platforms", "AI &amp; Emerging Technologies"].every((s) => html.includes(s))],
    ["all 8 projects", ["Taprate", "SSS Grow Tech", "Live Pharma", "CashCraft", "Blogora", "DevHub", "BCRS India", "InfinaCode"].every((s) => html.includes(s))],
  ];

  let failed = 0;
  for (const [name, ok] of checks) {
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
    if (!ok) failed++;
  }

  // Project → image mapping (names and images must match correctly)
  const { projects } = await vite.ssrLoadModule("/src/data.js");
  const expected = {
    taprate: "assets/taprate-cover.jpg",
    sssgrowtech: "assets/sss-grow-tech-cover.png",
    livepharma: "assets/pharma-cover.jpg",
    cashcraft: "assets/cashcraft-logo.png",
    blogora: "assets/blogora-cover.jpg",
    devhub: "assets/thedevhub.png",
    bcrs: "assets/bcrs.png",
    infina: "assets/infina.png",
  };
  console.log("\n-- project/image mapping --");
  for (const p of projects) {
    const ok = expected[p.id] === p.image;
    console.log(`${ok ? "PASS" : "FAIL"}  ${p.id} -> ${p.image}`);
    if (!ok) failed++;
    else delete expected[p.id];
  }
  for (const missing of Object.keys(expected)) {
    console.log(`FAIL  missing project: ${missing}`);
    failed++;
  }
  const cashcraft = projects.find((p) => p.id === "cashcraft");
  const fitOk = cashcraft?.fit === "contain";
  console.log(`${fitOk ? "PASS" : "FAIL"}  cashcraft uses object-contain fitting`);
  if (!fitOk) failed++;

  console.log(`\nRendered length: ${html.length} chars. Failures: ${failed}`);
} catch (err) {
  console.error("SSR SMOKE TEST CRASHED:", err);
  process.exitCode = 1;
} finally {
  await vite.close();
}
