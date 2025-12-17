import { createServerSupabaseClient } from '@/lib/supabase.server'
import Calendar from 'react-calendar'
import { format, isAfter } from 'date-fns'
import 'react-calendar/dist/Calendar.css'

type Availability = {
  id: string
  date: string
  is_available: boolean
  reason: string | null
  user_id: string
}

type User = {
  id: string
  email?: string
  phone?: string
}

export default async function SharePage({
  params,
}: {
  params: { userId: string }
}) {
  const supabase = await createServerSupabaseClient()
  
  // Fetch user info
  const { data: userData } = await supabase
    .from('users')
    .select('*')
    .eq('id', params.userId)
    .single()

  // Fetch availability
  const { data: availability } = await supabase
    .from('availability')
    .select('*')
    .eq('user_id', params.userId)
    .gte('date', format(new Date(), 'yyyy-MM-dd'))
    .order('date', { ascending: true })

  const unavailableDates = availability?.filter(a => !a.is_available) || []

  const tileClassName = ({ date, view }: { date: Date; view: string }) => {
    if (view === 'month') {
      const dateStr = format(date, 'yyyy-MM-dd')
      const isUnavailable = unavailableDates.some(a => a.date === dateStr)
      
      if (isUnavailable) {
        return 'bg-red-100 text-red-800 font-bold'
      }
    }
    return ''
  }

  const formatPhone = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '')
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`
    }
    return phone
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">
                Availability Calendar
              </h1>
              <p className="mt-2 text-gray-600">
                {userData?.phone ? 
                  `Viewing availability for ${formatPhone(userData.phone)}` :
                  'Viewing public availability calendar'
                }
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Calendar
                  value={new Date()}
                  tileClassName={tileClassName}
                  minDate={new Date()}
                  className="w-full border-0"
                />
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2">Legend:</h3>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-red-100 mr-2"></div>
                      <span>Unavailable</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <h2 className="text-xl font-bold mb-6">Upcoming Unavailability</h2>
                  
                  {unavailableDates.length === 0 ? (
                    <p className="text-gray-500">No upcoming unavailability marked</p>
                  ) : (
                    <ul className="space-y-4">
                      {unavailableDates.slice(0, 10).map((item) => (
                        <li key={item.id} className="p-4 bg-white rounded-lg shadow">
                          <div className="font-medium text-lg">
                            {format(new Date(item.date), 'EEEE, MMMM d, yyyy')}
                          </div>
                          {item.reason && (
                            <div className="mt-2 p-3 bg-red-50 rounded">
                              <span className="font-medium">Reason:</span>
                              <p className="mt-1 text-red-700">{item.reason}</p>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 p-6 bg-blue-50 rounded-lg">
                  <h3 className="font-bold text-blue-900 mb-2">How to Use This Calendar</h3>
                  <ul className="space-y-2 text-blue-800">
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                      <span>Red dates indicate unavailability</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                      <span>Click on dates for more details</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></span>
                      <span>This calendar is automatically updated</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              This calendar is shared publicly. Last updated {format(new Date(), 'MMM d, yyyy')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}