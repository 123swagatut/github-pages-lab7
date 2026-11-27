import { useEffect, useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import { dataUrl, getGreeting, type Greeting } from './api';

function Demo() {
  const [data, setData] = useState<Greeting>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    getGreeting(controller.signal).then(setData).catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, []);

  return (
    <main className="panel">
      <h1>{data?.greeting ?? (failed ? 'Данные недоступны' : 'Загрузка данных…')}</h1>
      {failed && <p role="alert">Проверьте источник и обновите страницу.</p>}
      <dl className="source">
        <dt>Источник данных</dt>
        <dd><a href={dataUrl}>{dataUrl}</a></dd>
      </dl>
    </main>
  );
}

function About() {
  return (
    <main className="panel">
      <h1>О сборке</h1>
      <dl className="modes">
        <div>
          <dt>Локальный запуск</dt>
          <dd>React получает JSON от json-server по маршруту <code>/api/data</code>.</dd>
        </div>
        <div>
          <dt>GitHub Pages</dt>
          <dd>Браузер читает файл <code>static/db/data.json</code> из ветки <code>gh-pages</code>.</dd>
        </div>
      </dl>
    </main>
  );
}

export default function App() {
  return (
    <div className="layout">
      <header className="top">
        <span className="brand">GitHub Pages</span>
        <nav aria-label="Разделы">
          <NavLink to="/" end>Демо</NavLink>
          <NavLink to="/about">О сборке</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Demo />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<main className="panel"><h1>Страница не найдена</h1></main>} />
      </Routes>
    </div>
  );
}
