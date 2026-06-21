import Card from './Card.jsx'

export default function Step1Invite({ onYes }) {
  return (
    <Card art="🐱🌹">
      <h1 className="title">Ты пойдёшь со мной на свидание?</h1>
      <div className="actions">
        <button type="button" className="btn btn--primary" onClick={onYes}>
          Да
        </button>
        <button
          type="button"
          className="btn btn--no"
          aria-disabled="true"
          aria-label="Нет (нельзя выбрать)"
          onClick={(e) => e.preventDefault()}
        >
          <span className="btn__label">Нет</span>
          <span className="btn__kiss" aria-hidden="true">
            💋
          </span>
        </button>
      </div>
    </Card>
  )
}
