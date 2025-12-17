"use client"
import Calendar from 'react-calendar'
import { format } from 'date-fns'
type Props = {
  unavailableDates: string[]
}
export default function PublicCalendar({ unavailableDates }: Props) {
  const tileClassName = ({ date, view }: { date: Date; view: string }) => {
    if (view === 'month') {
      const day = date.getDay() // 0 = Sunday, 6 = Saturday
      if (day === 0 || day === 6) return '' // ignore weekends
      const dateStr = format(date, 'yyyy-MM-dd')
      const isUnavailable = unavailableDates.some(d => d === dateStr)
      if (isUnavailable) return 'bg-red-100 text-red-800 font-bold'
    }
    return ''
  }
  return (
    <Calendar
      value={new Date()}
      tileClassName={tileClassName}
      minDate={new Date()}
      className="w-full border-0"
    />
  )
}
