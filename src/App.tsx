import React, { useState } from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';
import { Good } from './types/Good';
import { getAll, get5First, getRedGoods } from './api/goods';

export const App: React.FC = () => {
  const [goods, setGoods] = useState<Good[]>([]);
  const [errorMessage, setErrorMessage] = useState('');

  const loadGoods = (loader: () => Promise<Good[]>) => {
    setErrorMessage('');

    loader()
      .then(setGoods)
      .catch(() => {
        setErrorMessage('Failed to load goods. Please try again.');
      });
  };

  const handleLoadAll = () => {
    loadGoods(getAll);
  };

  const handleLoadFirstFive = () => {
    loadGoods(get5First);
  };

  const handleLoadRed = () => {
    loadGoods(getRedGoods);
  };

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button type="button" data-cy="all-button" onClick={handleLoadAll}>
        Load all goods
      </button>

      <button
        type="button"
        data-cy="first-five-button"
        onClick={handleLoadFirstFive}
      >
        Load 5 first goods
      </button>

      <button type="button" data-cy="red-button" onClick={handleLoadRed}>
        Load red goods
      </button>

      {errorMessage && <p>{errorMessage}</p>}

      <GoodsList goods={goods} />
    </div>
  );
};
