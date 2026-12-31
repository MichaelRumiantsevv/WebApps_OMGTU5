// заглушка через Data URI: SVG прямо в строке, без внешних файлов
function placeholder(text) {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='160' viewBox='0 0 200 160'>` +
    `<rect fill='#110c18' width='200' height='160'/>` +
    `<text fill='#6d6579' x='50%' y='52%' text-anchor='middle' font-size='14' font-family='sans-serif'>${text}</text>` +
    `</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function ProductCard({ product }) {
  return (
    <article className="card">
      <div className="card__image">
        <img
          src={product.image || placeholder(product.category)}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null; // чтобы не уйти в цикл, если заглушка тоже не загрузится
            e.currentTarget.src = placeholder(product.category);
          }}
        />
      </div>
      <span className="card__badge">{product.category}</span>
      <h3 className="card__title">{product.title}</h3>
      <div className="card__footer">
        <span className="card__price">{product.price.toLocaleString("ru-RU")} ₽</span>
        {product.rating && <span className="card__rating">★ {product.rating.rate}</span>}
      </div>
    </article>
  );
}
