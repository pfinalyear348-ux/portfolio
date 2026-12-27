// Quick checks on portfolio.js. Run them with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { profile, projects, moments, certifications } from './portfolio.js';

test('every picture exists in the public folder', () => {
  const pictures = [profile.avatar, profile.photo, ...moments.map((m) => m.src), ...projects.flatMap((p) => [p.img, p.heroImg])];
  for (const path of pictures.filter(Boolean)) assert.ok(existsSync(`public${path}`), `public${path} is missing`);
});

test('every project has its own address', () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
});

test('every link starts with https://', () => {
  const links = [profile.github, profile.linkedin, ...projects.flatMap((p) => Object.values(p.links)), ...certifications.map((c) => c.link)];
  for (const link of links.filter(Boolean)) assert.match(link, /^https:\/\//);
});
