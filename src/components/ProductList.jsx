import { useState, useEffect } from "react";
import { Filters } from "./Filters";
import { ProductCard } from "./ProductCard";

export function ProductList() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // состояние фильтров
  const [filters, setFilters] = useState({
    categories: [],
    minPrice: undefined,
    maxPrice: undefined,
  });

  // 1. загрузка данных при монтировании
  useEffect(() => {
    const controller = new AbortController();

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        // публичный API fakestoreapi — бесплатный, ключ не нужен
        const res = await fetch("https://fakestoreapi.com/products", {
          signal: controller.signal,
        });
        // fetch не считает 404/500 ошибкой, проверяем сами
        if (!res.ok) throw new Error(`Ошибка сети: ${res.status}`);
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        // если запрос отменили (компонент размонтирован), ошибку не показываем
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    loadData();
    // очистка: отменяет запрос, если компонент удалили до его завершения
    return () => controller.abort();
  }, []);

  // 2. фильтрация: пересчитываем список при изменении товаров или фильтров
  useEffect(() => {
    let result = products;
    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }
    if (filters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
      result = result.filter((p) => p.price <= filters.maxPrice);
    }
    setFilteredProducts(result);
  }, [products, filters]);

  if (loading) {
    return (
      <div className="status">
        <span className="spinner" aria-hidden="true" />
        <p>Загрузка товаров...</p>
      </div>
    );
  }
  if (error) {
    return <p className="status status--error">Ошибка: {error}</p>;
  }

  // верхняя граница ползунков — самая дорогая позиция
  const priceLimit = Math.ceil(Math.max(0, ...products.map((p) => p.price)));

  return (
    <section>
      <Filters onFilterChange={setFilters} initialFilters={filters} priceLimit={priceLimit} />

      <p className="counter">
        Найдено: <strong>{filteredProducts.length}</strong> из {products.length}
      </p>

      {filteredProducts.length === 0 ? (
        <p className="status">Товары не найдены по выбранным фильтрам.</p>
      ) : (
        <div className="grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
