import React, { useState } from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';
import { getAll, get5First, getRedGoods } from './api/goods';
import { Good } from './types/Good';

export const App: React.FC = () => {
  const [goods, setGoods] = useState<Good[]>([]);
  const [hasError, setHasError] = useState<boolean>(false);

  const loadGoods = (request: () => Promise<Good[]>): void => {
    setHasError(false);

    request()
      .then(loadedGoods => setGoods(loadedGoods))
      .catch(() => {
        setGoods([]);
        setHasError(true);
      });
  };

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button
        type="button"
        data-cy="all-button"
        onClick={() => loadGoods(getAll)}
      >
        Load all goods
      </button>

      <button
        type="button"
        data-cy="first-five-button"
        onClick={() => loadGoods(get5First)}
      >
        Load 5 first goods
      </button>

      <button
        type="button"
        data-cy="red-button"
        onClick={() => loadGoods(getRedGoods)}
      >
        Load red goods
      </button>

      {hasError && <p role="alert">Unable to load goods. Please try again.</p>}

      <GoodsList goods={goods} />
    </div>
  );
};
