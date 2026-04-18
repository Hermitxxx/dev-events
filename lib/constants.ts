
export type DevEvent = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: DevEvent[] = [
  {
    image: "/images/event1.png",
    title: "Google I/O 2026",
    slug: "google-io-2026",
    location: "Mountain View, CA",
    date: "May 19-20, 2026",
    time: "9:00 AM PDT",
  },
  {
    image: "/images/event2.png",
    title: "Microsoft Build 2026",
    slug: "microsoft-build-2026",
    location: "Seattle, WA",
    date: "May 25-27, 2026",
    time: "10:00 AM PDT",
  },
  {
    image: "/images/event3.png",
    title: "AWS Summit New York 2026",
    slug: "aws-summit-new-york-2026",
    location: "New York, NY",
    date: "July 15, 2026",
    time: "8:30 AM EDT",
  },
  {
    image: "/images/event4.png",
    title: "JSConf Asia 2026",
    slug: "jsconf-asia-2026",
    location: "Singapore",
    date: "August 7-8, 2026",
    time: "9:30 AM SGT",
  },
  {
    image: "/images/event5.png",
    title: "ETHGlobal London Hackathon 2026",
    slug: "ethglobal-london-2026",
    location: "London, UK",
    date: "September 11-13, 2026",
    time: "6:00 PM BST",
  },
  {
    image: "/images/event6.png",
    title: "React Miami Meetup: Next.js at Scale",
    slug: "react-miami-nextjs-at-scale",
    location: "Miami, FL",
    date: "June 18, 2026",
    time: "7:00 PM EDT",
  },
]