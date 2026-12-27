import { useState, type ReactNode } from 'react'
import { CalendarDays, Clock, CreditCard, MessageSquare, Phone, Video } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { APP_DOWNLOAD_URL } from '@/lib/constants'
import { getSlotsForDate, istDateString } from '@/lib/schedule'
import type { TherapistProfile } from '@/lib/types'
import { cn } from '@/lib/utils'

const sessionTypes = [
  { value: 'chat', label: 'Chat', description: 'Text-based counseling', Icon: MessageSquare },
  { value: 'audio_call', label: 'Audio Call', description: 'Voice call counseling', Icon: Phone },
  { value: 'video_call', label: 'Video Call', description: 'Face-to-face video counseling', Icon: Video },
] as const

type SessionType = (typeof sessionTypes)[number]['value']

interface BookingDialogProps {
  therapist: Pick<TherapistProfile, 'id' | 'chat_session_rate' | 'call_session_rate'>
  trigger: ReactNode
  initialSessionType?: SessionType
  /** Dresses the dialog in a page's own design; see `src/profile/booking.css`. */
  className?: string
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000

export function BookingDialog({
  therapist,
  trigger,
  initialSessionType = 'chat',
  className,
}: BookingDialogProps) {
  const [sessionType, setSessionType] = useState<SessionType>(initialSessionType)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  const now = new Date()
  const minDate = istDateString(now)
  const maxDate = istDateString(new Date(now.getTime() + WEEK_MS))
  const slots = date ? getSlotsForDate(therapist.id, date, now) : []
  const weekday = date
    ? new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' })
    : ''
  const price =
    sessionType === 'chat' ? therapist.chat_session_rate || 300 : therapist.call_session_rate || 500
  const selectedType = sessionTypes.find((option) => option.value === sessionType) ?? sessionTypes[0]

  const reset = () => {
    setSessionType(initialSessionType)
    setDate('')
    setTime('')
  }

  // Sign-in and payment need a backend, so checkout hands over to the Panha app.
  const handleCheckout = () => {
    toast.info('Complete your booking in the Panha app.')
    window.open(APP_DOWNLOAD_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <Dialog onOpenChange={reset}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        className={cn(
          'max-w-xl rounded-3xl border border-slate-100 bg-white p-0 shadow-2xl overflow-hidden',
          className,
        )}
      >
        <div className="bg-slate-50/80 px-8 py-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <DialogTitle className="text-2xl font-bold text-slate-800">Book Appointment</DialogTitle>
            <DialogDescription className="text-sm text-slate-500 mt-1 font-medium">
              Choose a convenient date, time, and session type.
            </DialogDescription>
          </div>
          <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
            <CalendarDays className="h-6 w-6 text-blue-600" />
          </div>
        </div>
        <div className="p-8 space-y-6 max-h-[85vh] overflow-y-auto">
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              1. Session Type
            </label>
            <div className="grid grid-cols-3 gap-3">
              {sessionTypes.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={sessionType === option.value}
                  onClick={() => setSessionType(option.value)}
                  className={cn(
                    'flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all',
                    sessionType === option.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
                      : 'border-slate-100 bg-white hover:border-slate-200 text-slate-600 hover:bg-slate-50',
                  )}
                >
                  <option.Icon
                    className={cn(
                      'h-6 w-6 mb-2',
                      sessionType === option.value ? 'text-blue-500' : 'text-slate-400',
                    )}
                  />
                  <span className="font-semibold text-sm">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                2. Select Date
              </label>
              <input
                type="date"
                min={minDate}
                max={maxDate}
                value={date}
                onChange={(event) => {
                  setDate(event.target.value)
                  setTime('')
                }}
                className="w-full rounded-2xl border-2 border-slate-100 bg-white p-4 font-medium text-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all shadow-sm"
              />
            </div>
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                3. Available Time
              </label>
              {date ? (
                slots.length === 0 ? (
                  <div className="rounded-2xl border-2 border-red-100 bg-red-50 p-4 text-center text-sm font-medium text-red-600 h-[60px] flex items-center justify-center">
                    {'Unavailable on '}
                    {weekday}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 max-h-[160px] overflow-y-auto pr-1">
                    {slots.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={time === item}
                        onClick={() => setTime(item)}
                        className={`rounded-xl border-2 p-2.5 text-sm font-semibold transition-all ${time === item ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm' : 'border-slate-100 hover:border-blue-200 hover:bg-slate-50 text-slate-600'}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-4 text-center text-sm font-medium text-slate-500 h-[60px] flex items-center justify-center">
                  Select a date first
                </div>
              )}
            </div>
          </div>
          <div className="rounded-3xl bg-slate-50 border border-slate-100 p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                <Clock className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <p className="font-bold text-slate-800">60 Min Session</p>
                <p className="text-sm text-slate-500 font-medium">{selectedType.description}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Total Amount
              </p>
              <p className="text-3xl font-extrabold text-blue-600">₹{price}</p>
            </div>
          </div>
          <Button
            onClick={handleCheckout}
            disabled={!date || !time}
            className="h-14 w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-bold text-white shadow-xl shadow-blue-500/20 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 disabled:shadow-none"
          >
            <CreditCard className="mr-2 h-5 w-5" />
            Proceed to Payment
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
