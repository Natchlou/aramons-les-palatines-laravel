import { AgentScheduleCalendar } from "@/components/agent-schedule-calendar"

export default function AgentPage({ interventions = [] }) {
  return (
    <AgentScheduleCalendar events={interventions} />
  )
}
