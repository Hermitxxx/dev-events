import EventCard from "@/components/EventCard";
import ExploreButton from "@/components/ExploreButton";
import { events } from "@/lib/constants";

export default function Home() {
  return (
    <section>
      <h1 className="text-center">The Hub for Every Dev Event <br /> You Can&apos;t Miss</h1>
      <p className="text-center">Hackathons , Meetups , and Conferences , All in One</p>
      <ExploreButton></ExploreButton>

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events list-none">
          {
            events.map((event, index) => (
              <EventCard key={index} {...event}></EventCard>
            ))
          }
        </ul>
      </div>
    </section>
  );
}
