import Card from './Card.jsx'
import { FOODS } from '../lib/foods.js'

export default function Step4Food({ onSelect }) {
  return (
    <Card art="😋">
      <h1 className="title">Что ты хочешь?</h1>
      <p className="subtitle">Выбери что тебе в кайф</p>

      <div className="foods">
        {FOODS.map((food) => (
          <button
            key={food.key}
            type="button"
            className="food"
            onClick={() => onSelect(food)}
          >
            <span className="food__emoji" aria-hidden="true">
              {food.emoji}
            </span>
            <span className="food__label">{food.label}</span>
          </button>
        ))}
      </div>
    </Card>
  )
}
