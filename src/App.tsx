import React, { useEffect, useState } from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';

import { getAll, get5First, getRedGoods } from './api/goods';
import { Good } from './types/Good';

export const App: React.FC = () => {
  const [loadType, setLoadtype] = useState('');
  const [goods, setGoods] = useState<Good[]>([]);

  useEffect(() => {
    if (loadType === 'All') {
      getAll()
        .then(setGoods)
        .catch(error => {
          // eslint-disable-next-line
          console.warn(error);
        });
    }

    if (loadType === 'First 5') {
      get5First()
        .then(setGoods)
        .catch(error => {
          // eslint-disable-next-line
          console.warn(error);
        });
    }

    if (loadType === 'Red only') {
      getRedGoods()
        .then(setGoods)
        .catch(error => {
          // eslint-disable-next-line
          console.warn(error);
        });
    }
  }, [loadType]);

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button
        type="button"
        onClick={() => setLoadtype('All')}
        data-cy="all-button"
      >
        Load all goods
      </button>

      <button
        type="button"
        onClick={() => setLoadtype('First 5')}
        data-cy="first-five-button"
      >
        Load 5 first goods
      </button>

      <button
        type="button"
        onClick={() => setLoadtype('Red only')}
        data-cy="red-button"
      >
        Load red goods
      </button>

      <GoodsList goods={goods} />
    </div>
  );
};
