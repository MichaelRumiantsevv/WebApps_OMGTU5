import { useState } from "react";

const CATEGORIES = [
  { id: "electronics", label: "Электроника" },
  { id: "jewelery", label: "Ювелирные изделия" },
  { id: "men's clothing", label: "Мужская одежда" },
  { id: "women's clothing", label: "Женская одежда" },
];

export function Filters({ onFilterChange, initialFilters, priceLimit }) {
  // самостоятельное задание 1: несколько категорий — массив в useState
  const [localCategories, setLocalCategories] = useState(initialFilters.categories);
  // цены держим строками, иначе поле нельзя стереть до конца
  const [localMinPrice, setLocalMinPrice] = useState(String(initialFilters.minPrice ?? ""));
  const [localMaxPrice, setLocalMaxPrice] = useState(String(initialFilters.maxPrice ?? ""));

  // ошибки валидации
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    const min = localMinPrice ? Number(localMinPrice) : undefined;
    const max = localMaxPrice ? Number(localMaxPrice) : undefined;

    // проверка на отрицательные значения
    if (min !== undefined && min < 0) errs.min = "Цена не может быть отрицательной";
    if (max !== undefined && max < 0) errs.max = "Цена не может быть отрицательной";

    // проверка диапазона: только если оба поля заполнены и оба валидны
    if (min !== undefined && max !== undefined && min >= 0 && max >= 0 && min > max) {
      errs.min = "Цена «от» не может быть больше цены «до»";
      errs.max = "Цена «до» не может быть меньше цены «от»";
    }
    return errs;
  };

  const handleApply = () => {
    const errs = validate();
    setErrors(errs);
    // если есть ошибки — не отправляем фильтры
    if (Object.keys(errs).length > 0) return;

    onFilterChange({
      categories: localCategories,
      minPrice: localMinPrice ? Number(localMinPrice) : undefined,
      maxPrice: localMaxPrice ? Number(localMaxPrice) : undefined,
    });
  };

  const handleReset = () => {
    setLocalCategories([]);
    setLocalMinPrice("");
    setLocalMaxPrice("");
    setErrors({});
    onFilterChange({ categories: [], minPrice: undefined, maxPrice: undefined });
  };

  const toggleCategory = (id) => {
    setLocalCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  // сбрасываем ошибку поля при ручном изменении,
  // чтобы она не висела после того, как пользователь начал исправлять значение
  const handleMinChange = (e) => {
    setLocalMinPrice(e.target.value);
    setErrors((prev) => ({ ...prev, min: "" }));
  };

  const handleMaxChange = (e) => {
    setLocalMaxPrice(e.target.value);
    setErrors((prev) => ({ ...prev, max: "" }));
  };

  return (
    <section className="filters">
      <fieldset className="filters__group">
        <legend className="field__label">Категории</legend>
        <div className="chips">
          {CATEGORIES.map((cat) => (
            <label key={cat.id} className="chip">
              <input
                type="checkbox"
                className="chip__input"
                checked={localCategories.includes(cat.id)}
                onChange={() => toggleCategory(cat.id)}
              />
              <span className="chip__text">{cat.label}</span>
            </label>
          ))}
        </div>
        <p className="field__hint">
          {localCategories.length === 0 ? "Не выбрано — показываются все категории" : `Выбрано: ${localCategories.length}`}
        </p>
      </fieldset>

      <div className="filters__prices">
        <div className="field">
          <label className="field__label" htmlFor="min-price">Цена от</label>
          <input
            id="min-price"
            type="number"
            className={`field__input ${errors.min ? "field__input--error" : ""}`}
            value={localMinPrice}
            onChange={handleMinChange}
            placeholder="0"
            min="0"
          />
          {/* самостоятельное задание 2: ползунок для ручной корректировки */}
          <input
            type="range"
            className="range__input"
            aria-label="Цена от, ползунок"
            min="0"
            max={priceLimit}
            value={localMinPrice || 0}
            onChange={handleMinChange}
          />
          {errors.min && <span className="field__error">{errors.min}</span>}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="max-price">Цена до</label>
          <input
            id="max-price"
            type="number"
            className={`field__input ${errors.max ? "field__input--error" : ""}`}
            value={localMaxPrice}
            onChange={handleMaxChange}
            placeholder={String(priceLimit)}
            min="0"
          />
          <input
            type="range"
            className="range__input"
            aria-label="Цена до, ползунок"
            min="0"
            max={priceLimit}
            value={localMaxPrice || priceLimit}
            onChange={handleMaxChange}
          />
          {errors.max && <span className="field__error">{errors.max}</span>}
        </div>
      </div>

      <div className="filters__actions">
        <button type="button" className="btn btn--primary" onClick={handleApply}>
          Применить фильтры
        </button>
        <button type="button" className="btn btn--secondary" onClick={handleReset}>
          Сбросить
        </button>
      </div>
    </section>
  );
}
