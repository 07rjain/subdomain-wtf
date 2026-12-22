import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const projects = JSON.parse(
  await readFile(new URL("../data/projects.json", import.meta.url), "utf8"),
);

test("the complete directory has 22 distinct projects and 24 allowed addresses", () => {
  assert.equal(projects.length, 22);
  assert.equal(new Set(projects.map((p) => p.id)).size, 22);
  const urls = projects.flatMap((p) => [p.url, ...(p.aliases || [])]);
  assert.equal(urls.length, 24);
  assert.equal(new Set(urls).size, 24);
  for (const url of urls) {
    assert.equal(new URL(url).protocol, "https:");
    assert.ok(new URL(url).hostname.endsWith(".subdomain.wtf"));
  }
});

test("Sidenotes uses the preferred canonical address", () => {
  assert.equal(
    projects.find((p) => p.id === "sidenotes").url,
    "https://sidenotes.subdomain.wtf",
  );
  assert.ok(!JSON.stringify(projects).includes("notegram"));
});

test("all projects have descriptive content and one supported category", () => {
  const categories = new Set([
    "AI & agents",
    "Developer tools",
    "Everyday",
    "Creative",
    "Learning",
  ]);
  for (const project of projects) {
    assert.ok(categories.has(project.category), project.name);
    assert.ok(project.description.length > 65, project.name);
    assert.ok(project.tagline.length > 15, project.name);
    assert.equal(project.tags.length, 2, project.name);
  }
});

test("standalone pages and directory cards agree on their canonical domains", async () => {
  for (const [folder, id] of Object.entries({
    airink: "airink",
    llm: "unified-llm-client",
    imagery: "imagery-sdk",
    dictation: "groq-dictation-kit",
  })) {
    const project = projects.find((entry) => entry.id === id);
    const html = await readFile(
      new URL(`../landings/${folder}/index.html`, import.meta.url),
      "utf8",
    );
    assert.ok(html.includes(`rel="canonical" href="${project.url}/"`), id);
  }
});
