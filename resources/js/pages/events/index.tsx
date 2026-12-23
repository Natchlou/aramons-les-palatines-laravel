import { Head } from "@inertiajs/react";
import { Event } from "@/types/event";
import event from "@/routes/event";
import { AgentScheduleCalendar, Intervention } from "@/components/agent-schedule-calendar";

type Props = {
    events: Intervention[];
};

export default function EventsIndex({ events }: Props) {
    return (
        <>
            <Head title="Mes événements" />
            <div className="flex h-full flex-1 py-8 px-16 container mx-auto">
                <AgentScheduleCalendar events={events} />
            </div>
        </>
    );
}

EventsIndex.layout = {
    breadcrumbs: [
        {
            title: "Mes événements",
            href: event.index(),
        },
    ],
};
