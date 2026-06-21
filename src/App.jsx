import { useRef, useState } from 'react'
import HeartsBackground from './components/HeartsBackground.jsx'
import Step1Invite from './components/Step1Invite.jsx'
import Step2Confirm from './components/Step2Confirm.jsx'
import Step3When from './components/Step3When.jsx'
import Step4Food from './components/Step4Food.jsx'
import Step5Final from './components/Step5Final.jsx'
import { formatDateRu, formatTime } from './lib/format.js'

export default function App() {
  const [step, setStep] = useState(1)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [food, setFood] = useState(null)
  const [sendStatus, setSendStatus] = useState('idle')
  const sentRef = useRef(false)

  async function sendInvite(payload) {
    setSendStatus('sending')
    try {
      const res = await fetch('/.netlify/functions/send-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      setSendStatus('ok')
    } catch (err) {
      console.error('Не удалось отправить приглашение:', err)
      setSendStatus('error')
    }
  }

  function handleSelectFood(selected) {
    setFood(selected)
    setStep(5)
    if (!sentRef.current) {
      sentRef.current = true
      sendInvite({
        date: formatDateRu(date),
        time: formatTime(time),
        food: selected.label,
      })
    }
  }

  return (
    <main className="app">
      <HeartsBackground celebrate={step === 5} />

      {step === 1 && <Step1Invite onYes={() => setStep(2)} />}
      {step === 2 && <Step2Confirm onNext={() => setStep(3)} />}
      {step === 3 && (
        <Step3When
          date={date}
          time={time}
          onDateChange={setDate}
          onTimeChange={setTime}
          onNext={() => setStep(4)}
        />
      )}
      {step === 4 && <Step4Food onSelect={handleSelectFood} />}
      {step === 5 && (
        <Step5Final
          dateText={formatDateRu(date)}
          timeText={formatTime(time)}
          sendStatus={sendStatus}
        />
      )}
    </main>
  )
}
