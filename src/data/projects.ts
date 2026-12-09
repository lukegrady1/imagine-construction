// Real Imagine Construction projects, using photos from the company's Facebook page.
// Photos live in /public/photos. Add a project here and it appears on /portfolio
// and gets its own /portfolio/[slug] page.

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  category: "bathrooms" | "interior";
  categoryLabel: string;
  location: string;
  scope: string;
  before: ProjectImage;
  after: ProjectImage;
  brief: string;
  gallery: ProjectImage[];
}

const img = (src: string, alt: string, width: number, height: number): ProjectImage => ({
  src: `/photos/${src}`,
  alt,
  width,
  height,
});

export const projects: Project[] = [
  {
    slug: "led-spa-bathroom",
    title: "Spa Bathroom with LED Lighting",
    category: "bathrooms",
    categoryLabel: "Bathroom",
    location: "Massachusetts",
    scope: "Full bathroom remodel",
    before: img("bath-led-before.jpg", "Dated bathroom with tub, shower curtain, and old vanity before remodel", 1178, 1338),
    after: img("bath-led-vanity.jpg", "Remodeled bathroom with double floating vanity and LED mirror", 1200, 1600),
    brief:
      "A dated bathroom with a tub, shower curtain, and tired vanity was taken down and rebuilt as a modern spa bath. It now has a double floating vanity under a backlit LED mirror, a glass-enclosed jetted tub-shower with rainfall heads and a lit niche, large-format tile, and LED cove lighting in the vaulted ceiling.",
    gallery: [
      img("bath-led-vanity.jpg", "Double floating vanity with backlit LED mirror", 1200, 1600),
      img("bath-led-vanity-wide.jpg", "Vanity, linen cabinet, and pendant lights under a vaulted ceiling", 1200, 1600),
      img("bath-led-shower.jpg", "Glass-enclosed jetted tub-shower with lit niche and rainfall heads", 1200, 1600),
      img("bath-led-before.jpg", "The bathroom before the remodel", 1178, 1338),
    ],
  },
  {
    slug: "marble-walk-in-shower",
    title: "Marble-Look Walk-In Shower",
    category: "bathrooms",
    categoryLabel: "Bathroom",
    location: "Massachusetts",
    scope: "Tub-to-shower conversion",
    before: img("bath-marble-before.jpg", "Bathroom with tub-shower combo and cultured-marble vanity before remodel", 1179, 1560),
    after: img("bath-marble-after.jpg", "Walk-in shower with marble-look walls and sliding glass door", 1179, 1516),
    brief:
      "The old tub-shower combo came out and a walk-in shower went in, with marble-look wall panels, a sliding glass door, a fold-down teak seat, and a handheld shower on a slide bar. It's easier to get in and out of and much easier to keep clean.",
    gallery: [
      img("bath-marble-after.jpg", "Finished walk-in shower with sliding glass door", 1179, 1516),
      img("bath-marble-shower.jpg", "Close-up of marble-look walls, fold-down seat, and handheld shower", 1200, 1600),
      img("bath-marble-before.jpg", "The bathroom before the remodel", 1179, 1560),
    ],
  },
  {
    slug: "accessible-walk-in-shower",
    title: "Accessible Walk-In Shower",
    category: "bathrooms",
    categoryLabel: "Bathroom",
    location: "Massachusetts",
    scope: "Bathroom remodel",
    before: img("bath-walkin-before.jpg", "Dated bathroom with tub and shower curtain before remodel", 1179, 1560),
    after: img("bath-walkin-after.jpg", "Gray-tile walk-in shower with grab bars", 1151, 1600),
    brief:
      "We took this bathroom down to the framing, replaced the tub with a large walk-in shower, and finished it in gray porcelain tile with a dark low-profile base. Grab bars, a curtain rod, and a handheld shower make it safer and easier to use every day.",
    gallery: [
      img("bath-walkin-after.jpg", "Finished walk-in shower with grab bars and handheld shower", 1151, 1600),
      img("bath-walkin-demo.jpg", "The bathroom opened up to the framing during demolition", 1179, 1578),
      img("bath-walkin-before.jpg", "The bathroom before the remodel", 1179, 1560),
    ],
  },
  {
    slug: "tiled-walk-in-shower",
    title: "Tiled Walk-In Shower Rebuild",
    category: "bathrooms",
    categoryLabel: "Bathroom",
    location: "Massachusetts",
    scope: "Shower rebuild",
    before: img("shower-tile-demo.jpg", "Shower stripped down to the studs during demolition", 1200, 1600),
    after: img("shower-tile-after.jpg", "Finished tiled walk-in shower with corner shelves", 1200, 1600),
    brief:
      "This shower was stripped to the studs, waterproofed with a full membrane system, and tiled floor to ceiling, with built-in corner shelves and a new base. We waterproof every shower we build properly so it lasts.",
    gallery: [
      img("shower-tile-after.jpg", "Finished tiled walk-in shower", 1200, 1600),
      img("shower-tile-progress.jpg", "Waterproofing membrane installed before tile", 1200, 1600),
      img("shower-tile-demo.jpg", "The shower opened up to the studs", 1200, 1600),
    ],
  },
  {
    slug: "framing-to-finished-hallway",
    title: "Framing to Finished Hallway",
    category: "interior",
    categoryLabel: "Interior",
    location: "Massachusetts",
    scope: "Interior remodel",
    before: img("hallway-before.jpg", "Open framing before walls were built", 568, 549),
    after: img("hallway-after.jpg", "Finished hallway with new doors, trim, and hardwood floors", 568, 549),
    brief:
      "Starting from bare framing, we built out new walls, hung doors, ran trim, and refinished the hardwood to create a clean, bright hallway and rooms.",
    gallery: [
      img("hallway-after.jpg", "Finished hallway", 568, 549),
      img("hallway-before.jpg", "The space at the framing stage", 568, 549),
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
