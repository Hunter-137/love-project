import Card from './Card.jsx'

export default function Step5Final({ dateText, timeText, sendStatus }) {
  return (
    <Card art="🍜💕">
      <h1 className="title">Рад, что ты не отказалась.</h1>
      <p className="final-note">
        Будь готова к <b>{dateText}</b> в <b>{timeText}</b>, я приеду за тобой
      </p>

      <p
        className={`send-status${sendStatus === 'error' ? ' send-status--error' : ''}`}
        role="status"
      >
        {sendStatus === 'sending' && 'Отправляю…'}
        {sendStatus === 'error' && 'Не получилось отправить — но свидание в силе 💗'}
      </p>
    </Card>
  )
}
