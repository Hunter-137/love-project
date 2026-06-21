import Card from './Card.jsx'

export default function Step2Confirm({ onNext }) {
  return (
    <Card art="😻">
      <h1 className="title">Подожди, ты действительно сказала да?</h1>
      <p className="subtitle">Я был готов, что ты скажешь «нет», ахах</p>
      <div className="actions">
        <button type="button" className="btn btn--primary btn--block" onClick={onNext}>
          Да-да-да!
        </button>
      </div>
    </Card>
  )
}
