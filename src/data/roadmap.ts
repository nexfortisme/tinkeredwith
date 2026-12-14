// What's on the bench. Edit freely; there are no dates on purpose.
// "Shipped" on the roadmap page fills itself from the latest releases.
// Items in `unreleased` also show in the strip on the home page.

export interface RoadmapItem {
  title: string;
  description: string;
  /** Optional, e.g. 'v1.5.0'. */
  target?: string;
}

export const roadmap: {
  unreleased: RoadmapItem[];
  planned: RoadmapItem[];
  someday: RoadmapItem[];
} = {
  unreleased: [
    {
      title: 'Home server control panel',
      description: 'A web page to start, stop and check on the game servers.',
    },
    {
      title: 'This site',
      description: 'How tinkeredwith.com is built, written up once it settles.',
    },
  ],
  planned: [
    {
      title: 'More features for Bart',
      description: 'The next round of changes to my self-hosted Discord bot. Should get back to this sometime...',
    }
  ],
  someday: [],
};
