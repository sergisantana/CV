export type Skill = {
  name: string;
  icon: string;
  url: string;
  logo?: string;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export type StackTechnology = {
  name: string;
  logos: string[];
};

export const currentStack: StackTechnology[] = [
  { name: "Kotlin", logos: ["/images/skills/kotlin.svg"] },
  { name: "Python", logos: ["/images/skills/python.svg"] },
  { name: "TypeScript", logos: ["/images/skills/typescript.svg"] },
  { name: "JavaScript", logos: ["/images/skills/javascript.svg"] },
  { name: "NodeJS", logos: ["/images/skills/node-js.svg"] },
  { name: "Angular", logos: ["/images/skills/angular.svg"] },
  { name: "Docker", logos: ["/images/skills/docker.svg"] },
  { name: "AWS", logos: ["/images/skills/aws.svg"] },
  { name: "Android", logos: ["/images/skills/android.svg"] },
  { name: "Linux", logos: ["/images/skills/linux.svg"] },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & runtimes",
    skills: [
      { name: "Python", icon: "Py", logo: "/images/skills/python.svg", url: "https://docs.python.org/3/" },
      { name: "JavaScript", icon: "JS", logo: "/images/skills/javascript.svg", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "TypeScript", icon: "TS", logo: "/images/skills/typescript.svg", url: "https://www.typescriptlang.org/docs/" },
      { name: "Kotlin", icon: "Kt", logo: "/images/skills/kotlin.svg", url: "https://kotlinlang.org/docs/home.html" },
      { name: "Java", icon: "Jv", logo: "/images/skills/java.svg", url: "https://docs.oracle.com/en/java/" },
      { name: "Bash", icon: "Sh", logo: "/images/skills/bash.svg", url: "https://www.gnu.org/software/bash/manual/" },
      { name: "SQL", icon: "SQL", logo: "/images/skills/postgresql.svg", url: "https://www.postgresql.org/docs/current/sql.html" },
      { name: "Visual Basic", icon: "VB", logo: "/images/skills/dotnet.svg", url: "https://learn.microsoft.com/en-us/dotnet/visual-basic/" },
      { name: "Node.js", icon: "Node", logo: "/images/skills/node-js.svg", url: "https://nodejs.org/docs/latest/api/" },
      { name: "V8", icon: "V8", logo: "/images/skills/v8.svg", url: "https://v8.dev/docs" },
      { name: "Chromium", icon: "Chr", logo: "/images/skills/chromium.svg", url: "https://www.chromium.org/developers/" },
      { name: "Angular", icon: "Ng", logo: "/images/skills/angular.svg", url: "https://angular.dev/overview" },
      { name: "jQuery", icon: "JQ", logo: "/images/skills/jquery.svg", url: "https://api.jquery.com/" },
      { name: "Web APIs", icon: "API", url: "https://developer.mozilla.org/en-US/docs/Web/API" },
    ],
  },
  {
    title: "Platforms & operating systems",
    skills: [
      { name: "Android", icon: "A", logo: "/images/skills/android.svg", url: "https://developer.android.com/docs" },
      { name: "Android Automotive OS", icon: "AAOS", logo: "/images/skills/android.svg", url: "https://source.android.com/docs/automotive" },
      { name: "AOSP", icon: "AOSP", logo: "/images/skills/android.svg", url: "https://source.android.com/" },
      { name: "Linux", icon: "Lx", logo: "/images/skills/linux.svg", url: "https://www.kernel.org/doc/html/latest/" },
    ],
  },
  {
    title: "Cloud & CI/CD",
    skills: [
      { name: "AWS", icon: "AWS", logo: "/images/skills/aws.svg", url: "https://docs.aws.amazon.com/" },
      { name: "Docker", icon: "Dk", logo: "/images/skills/docker.svg", url: "https://docs.docker.com/" },
      { name: "CI/CD", icon: "CI", logo: "/images/skills/github-actions.svg", url: "https://docs.github.com/en/actions/about-github-actions/understanding-github-actions" },
      { name: "Bamboo", icon: "Bm", logo: "/images/skills/bamboo.svg", url: "https://confluence.atlassian.com/bamboo/bamboo-documentation-289276764.html" },
      { name: "Jenkins", icon: "J", logo: "/images/skills/jenkins.svg", url: "https://www.jenkins.io/doc/" },
      { name: "GitHub Actions", icon: "GH", logo: "/images/skills/github-actions.svg", url: "https://docs.github.com/en/actions" },
    ],
  },
  {
    title: "Tooling & AI",
    skills: [
      { name: "Git", icon: "Git", logo: "/images/skills/git.svg", url: "https://git-scm.com/doc" },
      { name: "Gradle", icon: "Gr", logo: "/images/skills/gradle.svg", url: "https://docs.gradle.org/current/userguide/userguide.html" },
      { name: "ADB", icon: "ADB", logo: "/images/skills/android.svg", url: "https://developer.android.com/tools/adb" },
      { name: "Automated testing", icon: "Test", url: "https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/testing-with-github-actions" },
      { name: "REST APIs", icon: "REST", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" },
      { name: "GitHub Copilot", icon: "Cop", logo: "/images/skills/github-copilot.svg", url: "https://docs.github.com/en/copilot" },
      { name: "Claude", icon: "Cl", logo: "/images/skills/claude.svg", url: "https://docs.anthropic.com/" },
      { name: "MCP", icon: "MCP", logo: "/images/skills/mcp.svg", url: "https://modelcontextprotocol.io/introduction" },
      { name: "LLMs", icon: "LLM", url: "https://huggingface.co/docs/transformers/index" },
      { name: "AI coding agents", icon: "AI", url: "https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-coding-agent" },
      { name: "AI-assisted engineering workflows", icon: "AI", url: "https://docs.github.com/en/copilot" },
    ],
  },
];
