export type InterventionType =
  | "menage"
  | "communs"
  | "restauration"
  | "accompagnement"
  | "navette"
  | "maintenance"
  | "pause"

export type InterventionStatus =
  | "planned"
  | "in_progress"
  | "completed"
  | "cancelled"

export interface Event {
  id: number
  cleaner_id: number
  resident_id: number | null
  title: string
  description: string | null
  type: InterventionType
  start_at: string
  end_at: string
  all_day: boolean | number
  location: string | null
  status: InterventionStatus
  deleted_at: string | null
  created_at: string
  updated_at: string | null
}
