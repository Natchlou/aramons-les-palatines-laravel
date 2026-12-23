"use client";

import { useMemo, useRef, useState } from "react";
import { format, parse, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

import {
    EventCalendar,
    type EventCalendarApi,
} from "@/components/reui/event-calendar/event-calendar";
import { EventCalendarContent } from "@/components/reui/event-calendar/event-calendar-content";
import {
    EventCalendarNav,
    EventCalendarToolbar,
} from "@/components/reui/event-calendar/event-calendar-nav";
import type { CalendarEvent } from "@/components/reui/event-calendar/event-calendar-types";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
    CalendarDays,
    Clock3,
    MapPin,
    UserRound,
    FileText,
    Building2,
} from "lucide-react";
import { frenchCalendarI18n } from "@/lib/calendar-i18n";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface ResidentInfo {
    id: number;
    prefix: string | null;
    firstname: string;
    lastname: string;
    building: string | null;
    room: string | null;
}

interface CleanerInfo {
    id: number;
    name: string;
}

export interface Intervention {
    id: number;
    cleaner_id: number;
    resident_id: number | null;
    title: string;
    description: string | null;
    type: string;
    start_at: string;
    end_at: string;
    all_day: boolean | number;
    location: string | null;
    status: string;
    deleted_at: string | null;

    resident: ResidentInfo | null;
    cleaner: CleanerInfo | null;
}

interface InterventionData {
    cleaner_id: number;
    resident_id: number | null;
    description: string | null;
    type: string;
    status: string;
    location: string | null;
    resident: ResidentInfo | null;
    cleaner: CleanerInfo | null;
}

interface AgentScheduleCalendarProps {
    events: Intervention[];
}

// -----------------------------------------------------------------------------
// Configuration
// -----------------------------------------------------------------------------

const SERVICES: Record<string, { label: string; color: string }> = {
    menage: {
        label: "Ménage",
        color: "blue",
    },
    communs: {
        label: "Parties communes",
        color: "purple",
    },
    restauration: {
        label: "Restauration",
        color: "orange",
    },
    accompagnement: {
        label: "Accompagnement",
        color: "green",
    },
    navette: {
        label: "Navette",
        color: "yellow",
    },
    maintenance: {
        label: "Maintenance",
        color: "red",
    },
    pause: {
        label: "Pause",
        color: "gray",
    },
};

const STATUSES: Record<string, string> = {
    planned: "Planifié",
    in_progress: "En cours",
    completed: "Terminé",
    cancelled: "Annulé",
};

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function parseDate(value: string): Date {
    const normalized = value.replace(" ", "T").slice(0, 19);
    const [date, time] = normalized.split("T");

    const [year, month, day] = date.split("-").map(Number);
    const [hours, minutes, seconds] = time.split(":").map(Number);

    return new Date(year, month - 1, day, hours, minutes, seconds);
}

function formatTime(date: Date) {
    return format(date, "HH:mm");
}

function formatDate(date: Date) {
    return format(date, "EEEE d MMMM yyyy", { locale: fr });
}

function getResidentName(resident: ResidentInfo) {
    return [resident.prefix, resident.firstname, resident.lastname]
        .filter(Boolean)
        .join(" ");
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function AgentScheduleCalendar({ events }: AgentScheduleCalendarProps) {
    const apiRef = useRef<EventCalendarApi<InterventionData> | null>(null);

    const [selectedEvent, setSelectedEvent] =
        useState<CalendarEvent<InterventionData> | null>(null);

    const calendarEvents = useMemo(() => {
        return events
            .filter((event) => !event.deleted_at)
            .map((event): CalendarEvent<InterventionData> => ({
                id: String(event.id),
                title: event.title,
                start: parseDate(event.start_at),
                end: parseDate(event.end_at),
                allDay: event.all_day === true || event.all_day === 1,
                color: SERVICES[event.type]?.color ?? "blue",

                data: {
                    cleaner_id: event.cleaner_id,
                    resident_id: event.resident_id,
                    description: event.description,
                    type: event.type,
                    status: event.status,
                    location: event.location,
                    resident: event.resident,
                    cleaner: event.cleaner,
                },
            }));
    }, [events]);

    const data = selectedEvent?.data;

    return (
        <>
            <EventCalendar
                apiRef={apiRef}
                events={calendarEvents}
                defaultView="day"
                dayStartHour={7}
                dayEndHour={17}
                locale={fr}
                i18n={frenchCalendarI18n}
                slotDuration={30}
                snapDuration={15}
                weekStartsOn={1}
                onEventClick={(occurrence) => {
                    setSelectedEvent(occurrence.event);
                }}
                className="w-full"
            >
                <EventCalendarNav />
                <EventCalendarToolbar />
                <EventCalendarContent />
            </EventCalendar>

            <Dialog
                open={selectedEvent !== null}
                onOpenChange={(open) => {
                    if (!open) setSelectedEvent(null);
                }}
            >
                <DialogContent className="sm:max-w-120">
                    {selectedEvent && (
                        <>
                            <DialogHeader>
                                <div className="mb-2 flex items-center gap-2">
                                    <Badge>
                                        {data?.type && SERVICES[data.type]
                                            ? SERVICES[data.type].label
                                            : "Intervention"}
                                    </Badge>

                                    <Badge variant="outline">
                                        {data?.status
                                            ? (STATUSES[data.status] ??
                                              data.status)
                                            : "Inconnu"}
                                    </Badge>
                                </div>

                                <DialogTitle className="text-xl">
                                    {selectedEvent.title}
                                </DialogTitle>

                                <DialogDescription>
                                    Détails de l'intervention
                                </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-5 py-3">
                                {/* Date */}
                                <div className="flex items-start gap-3">
                                    <CalendarDays className="mt-0.5 size-5 text-muted-foreground" />

                                    <div>
                                        <p className="text-sm font-medium">
                                            Date
                                        </p>
                                        <p className="text-sm text-muted-foreground capitalize">
                                            {formatDate(selectedEvent.start)}
                                        </p>
                                    </div>
                                </div>

                                {/* Horaires */}
                                <div className="flex items-start gap-3">
                                    <Clock3 className="mt-0.5 size-5 text-muted-foreground" />

                                    <div>
                                        <p className="text-sm font-medium">
                                            Horaires
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {formatTime(selectedEvent.start)}
                                            {" — "}
                                            {formatTime(selectedEvent.end)}
                                        </p>
                                    </div>
                                </div>

                                {/* Résident */}
                                {data?.resident && (
                                    <div className="flex items-start gap-3">
                                        <UserRound className="mt-0.5 size-5 text-muted-foreground" />

                                        <div>
                                            <p className="text-sm font-medium">
                                                Résident
                                            </p>

                                            <p className="text-sm text-muted-foreground">
                                                {getResidentName(data.resident)}
                                            </p>

                                            {(data.resident.building ||
                                                data.resident.room) && (
                                                <p className="text-sm text-muted-foreground">
                                                    {[
                                                        data.resident
                                                            .building &&
                                                            `Bâtiment ${data.resident.building}`,
                                                        data.resident.room &&
                                                            `Chambre ${data.resident.room}`,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(" · ")}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Cleaner */}
                                {data?.cleaner && (
                                    <div className="flex items-start gap-3">
                                        <UserRound className="mt-0.5 size-5 text-muted-foreground" />

                                        <div>
                                            <p className="text-sm font-medium">
                                                Intervenant
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {data.cleaner.name}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Logement */}
                                {data?.location && (
                                    <div className="flex items-start gap-3">
                                        <MapPin className="mt-0.5 size-5 text-muted-foreground" />

                                        <div>
                                            <p className="text-sm font-medium">
                                                Logement
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {data.location}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Description */}
                                {data?.description && (
                                    <div className="flex items-start gap-3">
                                        <FileText className="mt-0.5 size-5 text-muted-foreground" />

                                        <div className="min-w-0">
                                            <p className="text-sm font-medium">
                                                Description
                                            </p>
                                            <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                                                {data.description}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-end">
                                <Button
                                    variant="outline"
                                    onClick={() => setSelectedEvent(null)}
                                >
                                    Fermer
                                </Button>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}
