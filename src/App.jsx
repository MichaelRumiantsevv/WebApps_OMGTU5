import { ProductList } from "./components/ProductList";

function App() {
  return (
    <main className="page">
      <header className="page__header">
        <h1 className="page__title">Каталог товаров</h1>
        <p className="page__subtitle">Лабораторная работа 5 — список товаров с фильтрами</p>
      </header>
      <ProductList />
    </main>
  );
}

export default App;
