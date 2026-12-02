import React, { useState } from 'react';
import './App.scss';
import { MemoizedGoodsList } from './GoodsList';

// import { getAll, get5First, getRed } from './api/goods';
// or
import * as goodsAPI from './api/goods';
import { Good } from './types/Good';

export const App: React.FC = () => {
  const [goods, setGoods] = useState<Good[]>([]);
  const [error, setError] = useState('');

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button
        type="button"
        data-cy="all-button"
        onClick={() => {
          setError('');
          goodsAPI
            .getAll()
            .then(element => setGoods(element))
            .catch(err => {
              setError(err.message);
            });
        }}
      >
        Load All goods
      </button>

      <button
        type="button"
        data-cy="first-five-button"
        onClick={() => {
          setError('');
          goodsAPI
            .get5First()
            .then(element => setGoods(element))
            .catch(err => {
              setError(err.message);
            });
        }}
      >
        Load 5 first goods
      </button>

      <button
        type="button"
        data-cy="red-button"
        onClick={() => {
          setError('');
          goodsAPI
            .getRedGoods()
            .then(element => setGoods(element))
            .catch(err => {
              setError(err.message);
            });
        }}
      >
        Load red goods
      </button>

      {error && <p>{error}</p>}

      <MemoizedGoodsList goods={goods} />
    </div>
  );
};
