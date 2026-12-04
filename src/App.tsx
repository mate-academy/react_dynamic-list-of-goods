import React, { useState } from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';
import { Good } from './types/Good';
import { getAll, get5First, getRedGoods } from './api/goods';
// or
// import * as goodsAPI from './api/goods';

export const App: React.FC = () => {
  const [goods, setGoods] = useState<Good[]>([]);
  const [errorMessage, setErrorMessage] = useState('');

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button
        type="button"
        data-cy="all-button"
        onClick={() => {
          setErrorMessage('');
          getAll()
            .then(setGoods)
            .catch(() => {
              setErrorMessage('Failed to load goods');
            });
        }}
      >
        Load All goods
      </button>

      <button
        type="button"
        data-cy="first-five-button"
        onClick={() => {
          setErrorMessage('');
          get5First()
            .then(setGoods)
            .catch(() => {
              setErrorMessage('Failed to load goods');
            });
        }}
      >
        Load 5 first goods
      </button>

      <button
        type="button"
        data-cy="red-button"
        onClick={() => {
          setErrorMessage('');
          getRedGoods()
            .then(setGoods)
            .catch(() => {
              setErrorMessage('Failed to load goods');
            });
        }}
      >
        Load red goods
      </button>
      {errorMessage && <p role="alert">{errorMessage}</p>}
      <GoodsList goods={goods} />
    </div>
  );
};
