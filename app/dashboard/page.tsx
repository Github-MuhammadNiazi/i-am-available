'use client'

import { useState, useEffect } from 'react'
import Calendar from 'react-calendar'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { format, addDays, isToday, isAfter } from 'date-fns'
import { LogOut, Calendar as CalendarIcon, Share2 } from 'lucide-react'
import 'react-calendar/dist/Calendar.css'

type ValuePiece = Date | null
type Value = ValuePiece | [ValuePiece, ValuePiece]

type Availability = {
  id: string
  date: string
  is_available: boolean
  reason: string | null
}

export default function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState<Value>(new Date())
  const [reason, setReason] = useState('')
  const [availability, setAvailability] = useState<Availability[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [shareUrl, setShareUrl] = useState('')
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)
      setShareUrl(`${window.location.origin}/share/${user.id}`)
      fetchAvailability(user.id)
    }
    getUser()
  }, [])

  const fetchAvailability = async (userId: string) => {
    const { data, error } = await supabase
      .from('availability')
      .select('*')
      .eq('user_id', userId)
      .gte('date', format(new Date(), 'yyyy-MM-dd'))
      .order('date', { ascending: true })

    if (!error && data) {
      setAvailability(data)
    }
    setLoading(false)
  }

  const handleDateSelect = async (date: Date) => {
    if (!user || !isAfter(date, addDays(new Date(), -1))) return

    const dateStr = format(date, 'yyyy-MM-dd')
    const existing = availability.find(a => a.date === dateStr)
    
    if (existing) {
      // Toggle availability
      await updateAvailability(dateStr, !existing.is_available)
    } else {
      // Mark as unavailable with reason
      await saveAvailability(dateStr, false)
    }
  }

  const saveAvailability = async (dateStr: string, isAvailable: boolean) => {
    if (!user) return
    
    setSaving(true)
    const { error } = await supabase
      .from('availability')
      .upsert({
        user_id: user.id,
        date: dateStr,
        is_available: isAvailable,
        reason: isAvailable ? null : reason
      })

    if (!error) {
      await fetchAvailability(user.id)
      setReason('')
    }
    setSaving(false)
  }

  const updateAvailability = async (dateStr: string, isAvailable: boolean) => {
    if (!user) return
    
    setSaving(true)
    const { error } = await supabase
      .from('availability')
      .update({ is_available: isAvailable, reason: isAvailable ? null : reason })
      .eq('user_id', user.id)
      .eq('date', dateStr)

    if (!error) {
      await fetchAvailability(user.id)
      setReason('')
    }
    setSaving(false)
  }

  const tileClassName = ({ date, view }: { date: Date; view: string }) => {
    if (view === 'month') {
      const dateStr = format(date, 'yyyy-MM-dd')
      const availabilityForDate = availability.find(a => a.date === dateStr)
      
      if (availabilityForDate && !availabilityForDate.is_available) {
        return 'bg-red-100 text-red-800 font-bold'
      }
      
      if (isToday(date)) {
        return 'bg-blue-100 text-blue-800 font-bold'
      }
    }
    return ''
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <CalendarIcon className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold">Availability Calendar</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigator.clipboard.writeText(shareUrl)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Copy Share Link
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-6">Select Your Availability</h2>
                <Calendar
                  onChange={setSelectedDate}
                  value={selectedDate}
                  onClickDay={handleDateSelect}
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
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-100 mr-2"></div>
                      <span>Today</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-6">Availability Details</h2>
                
                {selectedDate && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-lg mb-2">
                      {format(selectedDate as Date, 'MMMM d, yyyy')}
                    </h3>
                    
                    {availability.find(a => 
                      a.date === format(selectedDate as Date, 'yyyy-MM-dd')
                    )?.is_available === false ? (
                      <div className="p-4 bg-red-50 rounded-lg">
                        <p className="font-medium text-red-800">Marked as Unavailable</p>
                        <p className="mt-2 text-red-600">
                          Reason: {availability.find(a => 
                            a.date === format(selectedDate as Date, 'yyyy-MM-dd')
                          )?.reason || 'No reason provided'}
                        </p>
                        <button
                          onClick={() => updateAvailability(
                            format(selectedDate as Date, 'yyyy-MM-dd'),
                            true
                          )}
                          disabled={saving}
                          className="mt-3 w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                        >
                          Mark as Available
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Reason for unavailability (optional)
                          </label>
                          <textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            placeholder="e.g., Vacation, Doctor appointment, Busy with work"
                            rows={3}
                          />
                        </div>
                        <button
                          onClick={() => saveAvailability(
                            format(selectedDate as Date, 'yyyy-MM-dd'),
                            false
                          )}
                          disabled={saving}
                          className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
                        >
                          {saving ? 'Saving...' : 'Mark as Unavailable'}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-8">
                  <h3 className="font-semibold mb-4">Upcoming Unavailability</h3>
                  {availability.filter(a => !a.is_available).length === 0 ? (
                    <p className="text-gray-500">No days marked as unavailable</p>
                  ) : (
                    <ul className="space-y-3">
                      {availability
                        .filter(a => !a.is_available)
                        .slice(0, 5)
                        .map((item) => (
                          <li key={item.id} className="p-3 bg-red-50 rounded-lg">
                            <div className="font-medium">
                              {format(new Date(item.date), 'MMM d, yyyy')}
                            </div>
                            {item.reason && (
                              <div className="text-sm text-red-700 mt-1">
                                Reason: {item.reason}
                              </div>
                            )}
                          </li>
                        ))}
                    </ul>
                  )}
                </div>

                <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Share Your Calendar</h4>
                  <p className="text-sm text-blue-700 mb-3">
                    Others can view your availability at:
                  </p>
                  <div className="flex">
                    <input
                      type="text"
                      value={shareUrl}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md text-sm"
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(shareUrl)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}