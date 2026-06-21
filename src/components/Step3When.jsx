import Card from './Card.jsx'

export default function Step3When({ date, time, onDateChange, onTimeChange, onNext }) {
  const ready = Boolean(date && time)

  return (
    <Card art="🎈">
      <h1 className="title">Итак… Когда ты свободна?</h1>

      <div className="fields">
        <div className="field">
          <label className="field__label" htmlFor="date">
            Дата
          </label>
          <input
            id="date"
            className="field__input"
            type="date"
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
          />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="time">
            Время
          </label>
          <input
            id="time"
            className="field__input"
            type="time"
            value={time}
            onChange={(e) => onTimeChange(e.target.value)}
          />
        </div>
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn btn--primary btn--block"
          onClick={onNext}
          disabled={!ready}
        >
          Выбери дату 💗
        </button>
      </div>
    </Card>
  )
}
