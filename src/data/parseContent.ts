import type {
  Artist,
  Material,
  NavLink,
  SiteContent,
  SocialLink,
  TechniqueStep,
  TimelineEvent,
} from './types';

function section(raw: string, name: string): string {
  const pattern = new RegExp(`<!-- ${name} -->([\\s\\S]*?)(?=<!-- |$)`, 'i');
  const match = raw.match(pattern);
  return match ? match[1].trim() : '';
}

function meta(raw: string, key: string): string {
  const match = raw.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  return match ? match[1].trim() : '';
}

function splitBlocks(body: string): string[] {
  return body
    .split(/^## /m)
    .map((block) => block.trim())
    .filter(Boolean);
}

function parseNav(body: string): NavLink[] {
  return body
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '))
    .map((line) => {
      const [label, href] = line.slice(2).split('|');
      return { label: label.trim(), href: href.trim() };
    });
}

function parseSocial(body: string): SocialLink[] {
  return body
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '))
    .map((line) => {
      const [initials, label, href] = line.slice(2).split('|');
      return {
        initials: initials.trim(),
        label: label.trim(),
        href: href.trim(),
      };
    });
}

function parseTimeline(body: string): TimelineEvent[] {
  return splitBlocks(body).map((block) => {
    const lines = block.split('\n');
    const year = lines[0].trim();
    const titleLine = lines.find((line) => line.startsWith('### '));
    const title = titleLine ? titleLine.replace(/^###\s+/, '').trim() : '';
    const paragraphs = block
      .split(/\n\s*\n/)
      .slice(1)
      .map((p) => p.replace(/^###.+\n?/, '').trim())
      .filter(Boolean);
    return { year, title, paragraphs };
  });
}

function parseSteps(body: string): TechniqueStep[] {
  return splitBlocks(body).map((block) => {
    const [first, ...rest] = block.split('\n');
    const heading = first.trim();
    const number = heading.slice(0, 2);
    const title = heading.slice(3).trim();
    return { number, title, body: rest.join(' ').trim() };
  });
}

function parseMaterials(body: string): Material[] {
  return splitBlocks(body).map((block) => {
    const [first, ...rest] = block.split('\n');
    return { name: first.trim(), description: rest.join(' ').trim() };
  });
}

function parseArtists(body: string): Artist[] {
  return splitBlocks(body).map((block) => {
    const [first, ...rest] = block.split('\n');
    const imageLine = rest.find((line) => line.startsWith('!['));
    const imageMatch = imageLine?.match(/^!\[([^\]]*)\]\((.+)\)$/);
    const description = rest
      .filter((line) => !line.startsWith('!['))
      .join(' ')
      .trim();
    return {
      name: first.trim(),
      alt: imageMatch?.[1] ?? first.trim(),
      image: imageMatch?.[2] ?? '',
      description,
    };
  });
}

export function parseContent(raw: string): SiteContent {
  const heroTitle =
    raw.match(/^#\s+(.+)$/m)?.[1].trim() ?? 'HISTORY OF SCREEN PRINTING';

  return {
    siteName: meta(raw, 'site_name'),
    heroTitle,
    heroSubtitle: meta(raw, 'hero_subtitle'),
    heroCta: meta(raw, 'hero_cta'),
    footer: meta(raw, 'footer'),
    nav: parseNav(section(raw, 'NAV')),
    timeline: parseTimeline(section(raw, 'TIMELINE')),
    steps: parseSteps(section(raw, 'TECHNIQUE')),
    materials: parseMaterials(section(raw, 'MATERIALS')),
    artists: parseArtists(section(raw, 'ARTISTS')),
    social: parseSocial(section(raw, 'SOCIAL')),
  };
}
