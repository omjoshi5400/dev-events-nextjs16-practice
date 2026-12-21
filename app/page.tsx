import { cacheLife } from "next/cache";
import EventCard from "./components/EventCard";
import ExploreBtn from "./components/ExploreBtn"
import { events } from "./lib/constants";
import { IEvent } from "./model/event.model";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const Page = async () => {
    'use cache';
    cacheLife('minutes');

    const response = await fetch(`${baseUrl}/api/event`);
    const {events} = await response.json();

    return (
    <section>
        <h1 className="text-center">
            The Hub for Every Dev <br/> Event You Can't Miss
        </h1>
        <p className="text-center mt-5">
            Hackathons, Meetups and Conferences. All in One Place
        </p>

        <ExploreBtn />

        <div className="mt-20 space-y-7">
            <h3>Feature Events</h3>

                <ul className="events">
                {
                    events && events.length && events.map((event: IEvent, index) =>(
                        <li key={index}>
                            <EventCard {...event} />
                        </li>
                    ))
                }
            </ul>
        </div>
    </section>
  )
}

export default Page
