import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const read = (file) => readFileSync(path.join(dist, file), "utf8");
const css = readdirSync(path.join(dist, "_astro"))
  .filter((file) => file.endsWith(".css"))
  .map((file) => readFileSync(path.join(dist, "_astro", file), "utf8"))
  .join("\n");

function relativeLuminance(hex) {
  const [red, green, blue] = hex.match(/[a-f\d]{2}/gi).map((value) => parseInt(value, 16) / 255);
  const linear = [red, green, blue].map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);
  return (Math.max(foregroundLuminance, backgroundLuminance) + 0.05)
    / (Math.min(foregroundLuminance, backgroundLuminance) + 0.05);
}

test("production page has metadata, accessible navigation, and all requested sections", () => {
  const html = read("index.html");
  const expectedOrder = ["about", "experience", "skills", "academy", "talks", "contact"];

  for (const label of ["Main navigation", "Mobile navigation"]) {
    const start = html.indexOf(`aria-label="${label}"`);
    const end = html.indexOf("</nav>", start);
    const nav = html.slice(start, end);
    const actualOrder = [...nav.matchAll(/href="#(about|experience|skills|academy|talks|contact)"/g)]
      .map(([, section]) => section);
    assert.deepEqual(actualOrder, expectedOrder, `${label} links are out of order`);
  }

  const mainStart = html.indexOf("<main");
  const mainEnd = html.indexOf("</main>", mainStart);
  const main = html.slice(mainStart, mainEnd);
  const sectionOrder = [...main.matchAll(/<section id="([^"]+)"/g)].map(([, id]) => id);
  assert.deepEqual(sectionOrder, expectedOrder, "Portfolio sections are out of order");
  assert.ok(!html.includes('id="focus"'), "Replaced focus section should not remain");

  for (const fragment of [
    '<html lang="en">',
    'name="viewport"',
    'name="description"',
    'property="og:title"',
    'rel="canonical"',
    'href="/CV/favicon.svg"',
    'aria-label="Main navigation"',
    'aria-label="Mobile navigation"',
    'aria-label="Toggle color theme"',
    'href="#top"',
    '<body id="top"',
    'href="#about"',
    'href="#experience"',
    'href="#skills"',
    'href="#academy"',
    'href="#talks"',
    'href="#contact"',
    'id="about"',
    'id="experience"',
    'id="skills"',
    'id="academy"',
    'id="talks"',
    'id="contact"',
    'id="experience-title"',
    'id="skills-title"',
    'id="academy-title"',
    'id="talks-title"',
    'id="contact-title"',
    'aria-labelledby="experience-title"',
    'aria-labelledby="skills-title"',
    'aria-labelledby="academy-title"',
    'aria-labelledby="talks-title"',
    'aria-labelledby="contact-title"',
    'href="/CV/cv-sergi-santana.pdf"',
  ]) {
    assert.ok(html.includes(fragment), `Missing required page feature: ${fragment}`);
  }
  const favicon = readFileSync(path.join(dist, "favicon.svg"), "utf8");
  assert.ok(favicon.includes(".accent { fill: #4F46E5; }"));
  assert.ok(favicon.includes('<tspan class="accent">.</tspan>'));
  assert.ok(favicon.includes("@media (prefers-color-scheme: dark)"));

  assert.ok(html.includes("Senior System Software Engineer"));
  assert.ok(html.includes("Automotive Platforms, Tooling"));
  assert.ok(html.includes("10+ years"));
  assert.ok(html.includes("Current stack"));
  for (const technology of [
    "Kotlin",
    "Python",
    "TypeScript",
    "JavaScript",
    "NodeJS",
    "Angular",
    "Docker",
    "AWS",
    "Android",
    "Linux",
  ]) {
    assert.ok(html.includes(technology), `Missing current stack item: ${technology}`);
  }
  const currentStack = html.slice(
    html.indexOf('aria-label="Current technologies"'),
    html.indexOf("</ul>", html.indexOf('aria-label="Current technologies"')),
  );
  assert.ok(!currentStack.includes("GitHub Copilot"));
  assert.ok(!currentStack.includes("Claude"));
  assert.equal((html.match(/role="tooltip"/g) ?? []).length, 10);
  assert.ok(html.includes('aria-describedby="current-stack-tooltip-0"'));
  assert.equal((html.match(/tabindex="0"/g) ?? []).length, 10);
  assert.ok(html.includes("group-hover:-translate-y-1"));
  assert.ok(html.includes("Sergi Santana © 2026."));

  const avatarStart = html.indexOf('<figure class="hero-avatar');
  assert.ok(avatarStart >= 0, "Hero avatar should be rendered");
  const avatarEnd = html.indexOf("</figure>", avatarStart);
  const avatar = html.slice(avatarStart, avatarEnd);
  assert.ok(avatar.includes("mx-auto aspect-square w-40 sm:w-48"), "Mobile avatar should be centered and scale up on wider phones");
  assert.ok(avatar.includes('aria-label="Toggle greeting avatar"'));
  assert.ok(avatar.includes('aria-pressed="false"'));
  assert.ok(avatar.includes('role="status"'));
  assert.ok(avatar.includes('src="/CV/images/avatar-idle.png"'));
  assert.ok(avatar.includes('src="/CV/images/avatar-wave.png"'));
  assert.equal((avatar.match(/loading="eager"/g) ?? []).length, 2);
  assert.ok(avatar.includes("transition-opacity duration-300"));
  assert.ok(avatar.includes("motion-reduce:transition-none"));
  assert.ok(avatar.includes("group-hover:ring-indigo-500/40"));
  assert.ok(avatar.includes("dark:group-hover:ring-indigo-400/40"));
  assert.ok(!avatar.includes("click to say hi"));
  assert.ok(!avatar.includes("data-avatar-progress"));
  assert.ok(!html.includes("STAFF_MODE"));
  assert.ok(!html.includes("three quick taps"));
  assert.ok(!html.includes("XP "));
  assert.ok(readFileSync(path.join(dist, "images", "avatar-idle.png")).length > 0);
  assert.ok(readFileSync(path.join(dist, "images", "avatar-wave.png")).length > 0);
  assert.ok(!css.includes("hero-avatar-orbit"));
  assert.ok(css.includes("prefers-reduced-motion"));
});

test("experience and skills render CV content with linked documentation", () => {
  const html = read("index.html");
  const experienceStart = html.indexOf('<section id="experience"');
  const experienceEnd = html.indexOf('<section id="skills"', experienceStart);
  const experience = html.slice(experienceStart, experienceEnd);
  const skillsStart = html.indexOf('<section id="skills"');
  const skillsEnd = html.indexOf('<section id="academy"', skillsStart);
  const skills = html.slice(skillsStart, skillsEnd);

  for (const item of [
    "SEAT, S.A. / CUPRA",
    "Volkswagen Group Services",
    "Capgemini Engineering",
    "Vicente Torns",
    "Associate Professor",
    "Master&#39;s in Automotive Electricity and Electronics (ELTICA)",
    "Android Automotive",
    "CAN",
    "RSI",
    "Jetpack Compose",
    "MySQL",
    "Terraform",
    "Kibana",
    "New Relic",
    "Matomo",
    "OpenAPI (Swagger)",
    "OAuth 2.0 / JWT",
    "JSON-RPC",
    "AI Coding Agents",
    "Agentic Workflows",
  ]) {
    assert.ok(html.includes(item), `Missing portfolio content: ${item}`);
  }

  for (const group of [
    "Programming / Scripting Languages",
    "Platforms & Automotive",
    "Frontend Frameworks and Tools",
    "Backend & Databases",
    "Containerization & Cloud",
    "Observability",
    "CI/CD & Tooling",
    "API Standards & Protocols",
    "Architecture & Practices",
    "GenAI & AI-Assisted Engineering",
    "Languages",
  ]) {
    assert.ok(skills.includes(group.replaceAll("&", "&amp;")), `Missing LaTeX skill group: ${group}`);
  }
  for (const skill of [
    "Kotlin",
    "Java",
    "Python",
    "TypeScript",
    "JavaScript",
    "Bash",
    "Android Automotive",
    "AOSP",
    "Linux",
    "Chromium",
    "CAN",
    "RSI",
    "Angular",
    "Jetpack Compose",
    "Astro",
    "Tailwind CSS",
    "Web APIs",
    "Node.js",
    "PostgreSQL",
    "MySQL",
    "SQLite",
    "MongoDB",
    "Docker",
    "AWS",
    "Terraform",
    "Kibana",
    "New Relic",
    "Matomo",
    "GitHub Actions",
    "Jenkins",
    "Bamboo",
    "Git",
    "Gradle",
    "ADB",
    "Automated Testing",
    "REST",
    "OpenAPI (Swagger)",
    "WebSockets",
    "OAuth 2.0 / JWT",
    "AIDL",
    "JSON-RPC",
    "System Integration",
    "Modular Architecture (MVVM)",
    "Debugging",
    "Technical Documentation",
    "LLMs",
    "AI Coding Agents",
    "GitHub Copilot",
    "Claude",
    "MCP",
    "Agentic Workflows",
  ]) {
    assert.ok(skills.includes(skill.replaceAll("&", "&amp;")), `Missing LaTeX skill: ${skill}`);
  }
  for (const language of ["Spanish", "Catalan", "English", "Native", "Professional Working Proficiency"]) {
    assert.ok(skills.includes(language), `Missing language proficiency: ${language}`);
  }

  const seniorRoleStart = experience.indexOf("Senior System Software Engineer");
  const seniorArticleStart = experience.lastIndexOf("<article", seniorRoleStart);
  const seniorArticleEnd = experience.indexOf("</article>", seniorRoleStart);
  const seniorArticle = experience.slice(seniorArticleStart, seniorArticleEnd);
  const bulletListStart = seniorArticle.indexOf('<ul class="mt-4">');
  const bulletListEnd = seniorArticle.indexOf("</ul>", bulletListStart);
  const bulletList = seniorArticle.slice(bulletListStart, bulletListEnd);
  assert.equal((bulletList.match(/<li\b/g) ?? []).length, 4, "Experience should render every item in the editable bullets array");
  assert.ok(bulletList.includes("<strong>Android app</strong>"), "Inline bold markers should render as strong text");
  assert.ok(bulletList.includes("<strong>20%</strong>"));
  assert.ok(!bulletList.includes("**"), "Formatting markers should not appear in rendered copy");
  for (const bullet of [
    "Designed a scalable",
    "vehicle-booking platform",
    "Shaped the In-Car Apps strategy",
  ]) {
    assert.ok(bulletList.includes(bullet), `Missing experience bullet: ${bullet}`);
  }

  const skillListLabels = experience.match(/aria-label="[^"]+ skills"/g) ?? [];
  assert.equal(skillListLabels.length, 5, "Every experience should include its own skills block");
  assert.ok(
    seniorArticle.indexOf('aria-label="Senior System Software Engineer skills"') > bulletListEnd,
    "The experience skills block should follow its description",
  );
  for (const skill of ["LatinIME", "Node.js", "PostgreSQL", "AWS", "AI-assisted engineering"]) {
    assert.ok(seniorArticle.includes(skill), `Missing SEAT skill: ${skill}`);
  }
  for (const [role, expectedSkills] of [
    ["Associate Professor", ["Programming workshops", "Project supervision", "Technical mentoring"]],
    ["In-Car Web Applications Engineer", ["Angular", "WebSockets", "API & SDK integration"]],
    ["WebApp Platform Owner", ["Chromium", "Node.js", "Python", "Test automation"]],
    ["Software / Web Developer", ["JavaScript", "jQuery", "SQL", "Visual Basic"]],
  ]) {
    const roleStart = experience.indexOf(role);
    const roleArticleStart = experience.lastIndexOf("<article", roleStart);
    const roleArticleEnd = experience.indexOf("</article>", roleStart);
    const roleArticle = experience.slice(roleArticleStart, roleArticleEnd);
    const roleBulletListEnd = roleArticle.indexOf("</ul>");
    const roleSkillsBlock = roleArticle.indexOf(`aria-label="${role} skills"`);
    assert.ok(roleSkillsBlock > roleBulletListEnd, `${role} skills should follow its explanation`);
    for (const skill of expectedSkills) {
      assert.ok(roleArticle.includes(skill.replaceAll("&", "&amp;")), `Missing ${role} skill: ${skill}`);
    }
  }

  const skillLogos = [
    "python.svg",
    "javascript.svg",
    "typescript.svg",
    "kotlin.svg",
    "java.svg",
    "bash.svg",
    "postgresql.svg",
    "node-js.svg",
    "chromium.svg",
    "angular.svg",
    "android.svg",
    "linux.svg",
    "aws.svg",
    "docker.svg",
    "bamboo.svg",
    "jenkins.svg",
    "github-actions.svg",
    "git.svg",
    "gradle.svg",
    "github-copilot.svg",
    "claude.svg",
    "mcp.svg",
  ];
  for (const filename of skillLogos) {
    const file = path.join(dist, "images", "skills", filename);
    assert.ok(readFileSync(file).length > 0, `Missing skill logo: ${filename}`);
    assert.ok(skills.includes(`src="/CV/images/skills/${filename}"`), `Skill logo not rendered: ${filename}`);
  }
  for (const link of skills.match(/<a\b[^>]*>/g) ?? []) {
    assert.ok(link.includes('target="_blank"'), "Skill documentation links should open in a new tab");
    assert.ok(link.includes('rel="noopener noreferrer"'), "Skill documentation links should be safe");
  }
  const linuxLogo = readFileSync(path.join(dist, "images", "skills", "linux.svg"), "utf8");
  assert.match(linuxLogo, /<title>Tux, the Linux mascot, by Larry Ewing and The GIMP<\/title>/);

  assert.ok(html.includes('href="https://source.android.com/docs/automotive"'));
  assert.ok(html.includes('href="https://docs.anthropic.com/"'));
  assert.ok(html.includes('target="_blank" rel="noopener noreferrer"'));
  assert.ok(html.includes('href="https://cms.upc.edu/esp/estudis/formacio/curs/200200/master-formacio-permanent-electricitat-electronica-automobil-eltica-2026-27/"'));
  assert.ok(html.includes('h-8 w-20 px-1.5 sm:h-12 sm:w-36 sm:px-2.5'));
  assert.ok(experience.includes("md:hidden"), "The compact Experience logo should be used below desktop");
  assert.ok(experience.includes("hidden md:block"), "The full-size Experience logo should be inside the desktop card");
  assert.ok(experience.includes("h-12 w-36 px-2.5"), "Desktop Experience logos should use the original card size");
  assert.ok(
    html.indexOf("Senior System Software Engineer") < html.indexOf("Associate Professor"),
    "UPC teaching experience should follow the SEAT role",
  );
});

test("sticky navigation, timeline, reveals, and email copy feedback are present", () => {
  const html = read("index.html");
  const globalStyles = readFileSync(path.join(root, "src/styles/global.css"), "utf8");

  assert.match(html, /class="[^"]*\bsticky\b[^"]*\btop-0\b[^"]*\bz-50\b/);
  assert.equal((html.match(/<a\b[^>]*\bdata-nav-link\b/g) ?? []).length, 12);
  assert.equal((html.match(/class="scroll-mt-20/g) ?? []).length, 6);
  assert.ok(html.includes("IntersectionObserver"));
  assert.ok(html.includes('aria-live="polite"'));
  assert.ok(html.includes('data-copy-email="sergi.santana.ruiz@gmail.com"'));
  assert.ok(html.includes("experience-timeline"));
  assert.ok(html.includes("current-role"));
  assert.equal(
    (html.match(/class="[^"]*\bcurrent-role\b/g) ?? []).length,
    2,
    "SEAT and Associate Professor should both have active timeline nodes",
  );
  for (const token of [
    "--canvas: #ffffff",
    "--surface: #f4f4f5",
    "--text-primary: #09090b",
    "--text-secondary: #52525b",
    "--hairline: #e4e4e7",
    "--canvas: #09090b",
    "--surface: #111113",
    "--text-primary: #fafafa",
    "--text-secondary: #a1a1aa",
    "--hairline: #27272a",
    "--accent: #4f46e5",
    "--accent-hover: #4338ca",
    "--accent: #818cf8",
    "--accent-hover: #6366f1",
  ]) {
    assert.ok(globalStyles.includes(token), `Missing visual design token: ${token}`);
  }
  assert.ok(globalStyles.includes("outline: 2px solid var(--accent)"));
  assert.ok(!/\.talk-photo\s*\{[^}]*filter:\s*grayscale/.test(globalStyles), "Talk photos should retain their natural color");
  assert.ok(html.includes('href="mailto:sergi.santana.ruiz@gmail.com"'));
  const contactStart = html.indexOf('<section id="contact"');
  const contactEnd = html.indexOf("</section>", contactStart);
  const contact = html.slice(contactStart, contactEnd);
  assert.ok(contact.includes("bg-accent px-5 text-sm font-medium text-white"));
  assert.ok(contact.includes("dark:bg-accent dark:text-zinc-950"));
  for (const [foreground, background, minimum, label] of [
    ["#52525b", "#f4f4f5", 7, "light secondary text"],
    ["#a1a1aa", "#111113", 7, "dark secondary text"],
    ["#ffffff", "#4f46e5", 4.5, "light primary CTA"],
    ["#ffffff", "#4338ca", 4.5, "light CTA hover"],
    ["#09090b", "#818cf8", 4.5, "dark primary CTA"],
    ["#000000", "#6366f1", 4.5, "dark CTA hover"],
  ]) {
    assert.ok(contrastRatio(foreground, background) >= minimum, `${label} must meet ${minimum}:1 contrast`);
  }
  assert.ok(css.includes(".has-reveal"));
  assert.ok(css.includes("prefers-reduced-motion"));
});

test("academy renders the TFG in Education and links supervised projects", () => {
  const html = read("index.html");
  const academyStart = html.indexOf('<section id="academy"');
  const academyEnd = html.indexOf('<section id="talks"', academyStart);
  const academy = html.slice(academyStart, academyEnd);

  for (const item of [
    "B.Sc. in Audiovisual Systems Engineering",
    "Android Kotlin Developer Nanodegree",
    "Final Degree Project (TFG)",
    "Class D Audio Amplifier",
    "Udacity logo",
    "ISDI logo",
    "Supervised projects",
    "Design and Implementation of an Android App to Manage and Monitor a Vehicle",
    "Design and Development of a Web App for Vehicle Maintenance",
    "Development of a Web App Analytics for Vehicle Infotainment",
    "Universitat Autònoma de Barcelona (UAB)",
    "Development of Infotainment App to display racing vehicle signals",
    "An Android application for managing a vehicle and monitoring its status.",
    "A web application to support vehicle maintenance management.",
    "A web application for analytics related to vehicle infotainment.",
    "Inés Martí",
    "Marc Campi",
    "Raúl Quirós",
    "David Cosialls",
    "2023",
  ]) {
    assert.ok(html.includes(item), `Missing academy content: ${item}`);
  }

  assert.ok(!academy.includes("Associate Professor"));
  assert.ok(!academy.includes("Academic publications"));
  assert.ok(academy.includes("Universitat Autònoma de Barcelona (UAB)"));
  assert.ok(academy.includes('src="/CV/images/logos/uab.png"'));
  assert.ok(academy.includes('alt="Universitat Autònoma de Barcelona logo"'));
  assert.ok(
    academy.includes("h-8 w-20 px-1.5 sm:h-12 sm:w-36 sm:px-2.5"),
    "Academy logos should stay compact on mobile and scale up on larger screens",
  );
  assert.ok(academy.includes("sm:hidden"), "The outside Academy metadata row should be mobile-only");
  assert.ok(academy.includes("hidden flex-col items-start gap-2 border-t border-hairline pt-3 sm:flex"));
  assert.ok(academy.includes("h-12 w-36 px-2.5"), "Desktop Academy logos should be inside their cards");
  assert.ok(!academy.includes("h-10 w-24 px-2"));
  const educationStart = academy.indexOf("<article");
  const educationEnd = academy.indexOf("</article>", educationStart);
  const educationCard = academy.slice(educationStart, educationEnd);
  const educationCategory = educationCard.indexOf(">Education<");
  const educationTitle = educationCard.indexOf("B.Sc. in Audiovisual Systems Engineering");
  assert.ok(educationCategory < educationTitle);
  assert.ok(!educationCard.slice(educationCategory, educationTitle).includes("<img"), "Logo should not occupy space above the Education title");
  assert.ok(educationCard.indexOf('src="/CV/images/logos/upc.svg"') > educationTitle, "The desktop Education logo should follow the card content");
  assert.ok(academy.includes('href="https://www.udacity.com/"'));
  assert.ok(academy.includes('href="https://masters.isdi.education/pmax-negocios-v2/"'));
  assert.ok(academy.includes('<div class="grid gap-3">'), "Academy entries should display as full-width rows");
  assert.ok(academy.includes('<ul class="grid gap-3">'), "Supervised projects should display as full-width rows");
  for (const [title, year, logo] of [
    ["Design and Implementation of an Android App to Manage and Monitor a Vehicle", "2026", "upc.svg"],
    ["Design and Development of a Web App for Vehicle Maintenance", "2025", "upc.svg"],
    ["Development of a Web App Analytics for Vehicle Infotainment", "2024", "uab.png"],
    ["Development of Infotainment App to display racing vehicle signals", "2023", "upc.svg"],
  ]) {
    const titleIndex = academy.indexOf(title);
    const cardStart = academy.lastIndexOf("<li", titleIndex);
    const cardEnd = academy.indexOf("</li>", titleIndex);
    const card = academy.slice(cardStart, cardEnd);
    assert.ok(card.indexOf(year) < card.indexOf(`src="/CV/images/logos/${logo}"`), `${year} should precede its university logo`);
    assert.ok(
      card.lastIndexOf(`src="/CV/images/logos/${logo}"`) > card.indexOf('class="order-2 interactive-card'),
      `${year} desktop logo should be inside its card`,
    );
  }
  const projectTitle = "Development of Infotainment App to display racing vehicle signals";
  const projectTitleIndex = academy.indexOf(projectTitle);
  const projectCardStart = academy.lastIndexOf("<li", projectTitleIndex);
  const projectCardEnd = academy.indexOf("</li>", projectTitleIndex);
  const projectCard = academy.slice(projectCardStart, projectCardEnd);
  assert.ok(projectCard.indexOf("Author: David Cosialls") < projectCard.indexOf(">View project<"));
  assert.ok(html.includes('href="https://upcommons.upc.edu/entities/publication/df9a8345-693f-48c0-a118-a6fe63fb76b6"'));
  assert.ok(html.includes('href="https://upcommons.upc.edu/entities/publication/1261e605-9153-45e8-a009-5bcd9060d65d"'));
});

test("talks are rendered from the data collection", () => {
  const html = read("index.html");
  const talksStart = html.indexOf('<section id="talks"');
  const memEventIndex = html.indexOf("MEMEnginy / UAB", talksStart);
  const memTopicIndex = html.indexOf("Software development and careers in automotive engineering", memEventIndex);
  const memDateIndex = html.indexOf("2026", talksStart);
  const memLogoIndex = html.indexOf('src="/CV/images/logos/memenginy.svg"', talksStart);
  const memDesktopLogoIndex = html.indexOf('src="/CV/images/logos/memenginy.svg"', memLogoIndex + 1);
  const memArticleStart = html.lastIndexOf("<article", memEventIndex);
  const memArticleEnd = html.indexOf("</article>", memEventIndex);

  for (const event of [
    "CASA SEAT / UPF",
    "MEMEnginy / UAB",
    "Google Automotive Partner Bootcamp",
    "Mobile World Congress (MWC) Open Innovation Challenge 2025",
    "Startup scouting for connected-car partnerships",
  ]) {
    assert.ok(html.includes(event), `Missing talk or event: ${event}`);
  }

  assert.ok(html.includes("2025–2026"));
  assert.ok(html.includes("San Francisco, USA"));
  assert.ok(html.includes('href="https://www.memenginy.cat/"'));
  assert.ok(html.includes('href="https://engineeringhub.cat/"'));
  assert.ok(html.includes('href="https://mwc-open-innovation-challenge-2025.b2match.io/"'));
  assert.ok(html.includes('href="https://proyecto-ascender.com/en/mobile-world-congress-2025-2/"'));
  assert.ok(html.includes("Represented SEAT in startup scouting sessions to identify partners for our connected-car app portfolio."));
  assert.ok(html.includes("Speaking at MEMEnginy, Universitat Autònoma de Barcelona."));
  assert.ok(html.includes("Talk at CASA SEAT with the UPF Engineering Hub."));
  assert.ok(html.includes('alt="Sergi Santana standing in front of the Android statue at Google"'));
  assert.ok(html.includes('src="/CV/images/logos/google.svg"'));
  assert.ok(html.includes('alt="Google logo"'));
  assert.ok(html.includes("At the Google Automotive Partner Bootcamp in San Francisco."));
  assert.match(html, /src="\/CV\/_astro\/gapb-sergi[^"]+\.webp"/);
  assert.ok(html.includes("aspect-[4/5]"));
  assert.ok(!html.includes("Android for Cars documentation"));
  assert.ok(!html.includes('href="https://developer.android.com/training/cars"'));
  assert.ok(html.includes('alt="Sergi Santana speaking at the MEMEnginy event at UAB"'));
  assert.ok(html.includes("/CV/_astro/"));
  assert.ok(memEventIndex < memTopicIndex, "Talk card should lead with the event name");
  assert.ok(memDateIndex < memLogoIndex && memLogoIndex < memArticleStart, "Mobile talk metadata should be outside the card");
  assert.ok(memDesktopLogoIndex > memEventIndex && memDesktopLogoIndex < memArticleEnd, "Desktop talk logo should be inside the card");
  assert.ok(html.includes("sm:hidden"), "The outside Talks metadata row should be mobile-only");
  assert.ok(html.includes("h-12 w-36 px-2.5"), "Desktop Talks logos should be inside their cards");
});

test("organization logos are local, accessible, and use initials when unavailable", () => {
  const html = read("index.html");
  const localLogos = [
    "seat-cupra.svg",
    "seat-sa-lockup.png",
    "vw-group-services.svg",
    "capgemini-engineering.svg",
    "memenginy.svg",
    "ehub.svg",
    "accio.png",
    "upc.svg",
    "uab.png",
    "vicente-torns.png",
    "google.svg",
    "udacity.svg",
    "isdi.svg",
  ];

  for (const filename of localLogos) {
    const file = path.join(dist, "images", "logos", filename);
    assert.ok(readFileSync(file).length > 0, `Missing built logo: ${filename}`);
    assert.ok(html.includes(`src="/CV/images/logos/${filename}"`), `Logo not rendered: ${filename}`);
  }

  const seatExperienceIndex = html.indexOf("SEAT, S.A. / CUPRA");
  const seatCardStart = html.lastIndexOf("<article", seatExperienceIndex);
  const seatCardEnd = html.indexOf("</article>", seatExperienceIndex);
  const seatCard = html.slice(seatCardStart, seatCardEnd);
  assert.ok(seatCard.includes('src="/CV/images/logos/seat-sa-lockup.png"'));
  assert.ok(seatCard.includes('src="/CV/images/logos/seat-cupra.svg"'));
  assert.ok(seatCard.includes("dark:hidden"));
  assert.ok(seatCard.includes("hidden dark:block"));
  assert.ok(seatCard.indexOf('src="/CV/images/logos/seat-sa-lockup.png"') < seatCard.indexOf('<div class="experience-card">'));
  assert.ok(seatCard.lastIndexOf('src="/CV/images/logos/seat-sa-lockup.png"') > seatCard.indexOf('<div class="experience-card">'));

  assert.ok(html.includes('src="/CV/images/logos/vicente-torns.png"'));
  assert.ok(html.includes('alt="Vicente Torns logo"'));
  assert.ok(!html.includes("object-contain grayscale"), "Company, event, and skill logos should retain their original colors");
  const mwcEventIndex = html.indexOf("Mobile World Congress (MWC) Open Innovation Challenge 2025");
  const mwcLogoIndex = html.indexOf('src="/CV/images/logos/accio.png"');
  const mwcDesktopLogoIndex = html.indexOf('src="/CV/images/logos/accio.png"', mwcLogoIndex + 1);
  const mwcArticleStart = html.lastIndexOf("<article", mwcEventIndex);
  const mwcArticleEnd = html.indexOf("</article>", mwcEventIndex);
  assert.ok(mwcLogoIndex < mwcArticleStart, "Mobile talk logo should sit beside the date outside the content card");
  assert.ok(mwcDesktopLogoIndex > mwcEventIndex && mwcDesktopLogoIndex < mwcArticleEnd, "Desktop talk logo should be inside the content card");
  assert.ok(!html.includes("MWC Open Innovation Challenge 2025 event logo"));
  assert.ok(
    html.includes("h-8 w-20 px-1.5 sm:h-12 sm:w-36 sm:px-2.5"),
    "Talk logos should stay compact on mobile and scale up on larger screens",
  );
});

test("GitHub Pages project base and CV links are included in the Pages output", () => {
  const html = read("index.html");
  assert.ok(html.includes('href="https://sergisantana.github.io/CV/"'));
  assert.ok(html.includes('href="/CV/cv-sergi-santana.pdf"'));
  const copyScript = readFileSync(path.join(root, "scripts/copy-cvs.mjs"), "utf8");
  assert.ok(!copyScript.includes("_ES.pdf"));
  assert.ok(!copyScript.includes("_CA.pdf"));
  assert.ok(copyScript.includes('"cv/SergiSantanaCV_EN.pdf", "public/Sergi_Santana_Ruiz_CV.pdf"'));
  const workflow = readFileSync(path.join(root, ".github/workflows/deploy.yml"), "utf8");
  assert.ok(workflow.includes("root_file: cv/SergiSantanaCV_EN.tex"));
  assert.ok(!workflow.includes("SergiSantanaCV_ES.tex"));
  assert.ok(!workflow.includes("SergiSantanaCV_CA.tex"));
  assert.ok(copyScript.includes('"cv/SergiSantanaCV_EN.pdf", "public/cv-sergi-santana.pdf"'));
});
