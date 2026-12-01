import React, { useState } from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';
import { Good } from './types/Good';
import { get5First, getAll, getRedGoods } from './api/goods';

export const App: React.FC = () => {
  const [goods, setGoods] = useState<Good[]>([]);
  const [errorMessage, setErrorMessage] = useState('');

  const loadAll = () =>
    getAll()
      .then(setGoods)
      .catch(error => setErrorMessage(error.message));

  const loadFiveFirst = () =>
    get5First()
      .then(setGoods)
      .catch(error => setErrorMessage(error.message));

  const loadRed = () =>
    getRedGoods()
      .then(setGoods)
      .catch(error => setErrorMessage(error.message));

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button type="button" data-cy="all-button" onClick={loadAll}>
        Load all goods
      </button>

      <button type="button" data-cy="first-five-button" onClick={loadFiveFirst}>
        Load 5 first goods
      </button>

      <button type="button" data-cy="red-button" onClick={loadRed}>
        Load red goods
      </button>

      <GoodsList goods={goods} />
      <p>{errorMessage}</p>
    </div>
  );
};
