export default function Card({ art, children }) {
  return (
    <div className="card">
      {art && (
        <div className="card__art" aria-hidden="true">
          {art}
        </div>
      )}
      {children}
    </div>
  )
}
