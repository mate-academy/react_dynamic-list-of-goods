import React, { useState } from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';
import { getAll, get5First, getRedGoods } from './api/goods';
import { Good } from './types/Good';

export const App: React.FC = React.memo(() => {
  const [goods, setGoods] = useState<Good[]>([]);
  const [error, setError] = useState('');

  const handleError = (err: Error) => {
    setError(err.message);
  };

  const loadAllGoods = () => {
    setError('');

    getAll().then(setGoods).catch(handleError);
  };

  const loadFirstFive = () => {
    setError('');

    get5First().then(setGoods).catch(handleError);
  };

  const loadRedGoods = () => {
    setError('');

    getRedGoods().then(setGoods).catch(handleError);
  };

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button type="button" data-cy="all-button" onClick={loadAllGoods}>
        Load all goods
      </button>

      <button type="button" data-cy="first-five-button" onClick={loadFirstFive}>
        Load 5 first goods
      </button>

      <button type="button" data-cy="red-button" onClick={loadRedGoods}>
        Load red goods
      </button>

      {error && <p role="alert">{error}</p>}

      <GoodsList goods={goods} />
    </div>
  );
});

App.displayName = 'App';
