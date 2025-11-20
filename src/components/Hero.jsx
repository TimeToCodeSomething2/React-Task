export default function Hero({ title, subtitle, buttonText }) {
  return (
    <section className="hero">
      <div className="hero__overlay" />
      <div className="container hero__content">
        <div>
          <div className="hero__caption">RECENSA</div>
          <h1 className="hero__title">{title}</h1>
          {subtitle && <p className="hero__text">{subtitle}</p>}
          {buttonText && (
            <button className="btn hero__btn">{buttonText}</button>
          )}
        </div>
      </div>
    </section>
  )
}
