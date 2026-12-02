import React from 'react';
import './App.scss';

import { Good } from './types/Good';

import { GoodsList } from './GoodsList';

import { getAll, get5First, getRedGoods } from './api/goods';

export const App: React.FC = () => {
  const [goods, setGoods] = React.useState<Good[]>([]);
  const [error, setError] = React.useState<string>('');

  const loadAllGoods = async () => {
    setError('');
    try {
      const allGoods = await getAll();

      setGoods(allGoods);
    } catch (_error) {
      setError('Failed to load goods. Please try again later.');
    }
  };

  const loadFirstFiveGoods = async () => {
    setError('');
    try {
      const firstFiveGoods = await get5First();

      setGoods(firstFiveGoods);
    } catch (_error) {
      setError('Failed to load goods. Please try again later.');
    }
  };

  const loadRedGoods = async () => {
    setError('');
    try {
      const redGoods = await getRedGoods();

      setGoods(redGoods);
    } catch (_error) {
      setError('Failed to load goods. Please try again later.');
    }
  };

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button type="button" data-cy="all-button" onClick={loadAllGoods}>
        Load All goods
      </button>

      <button
        type="button"
        data-cy="first-five-button"
        onClick={loadFirstFiveGoods}
      >
        Load 5 first goods
      </button>

      <button type="button" data-cy="red-button" onClick={loadRedGoods}>
        Load red goods
      </button>

      <GoodsList goods={goods} />
      <div className="error-message">{error}</div>
    </div>
  );
};
