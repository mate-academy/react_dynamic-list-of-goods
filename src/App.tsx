import React from 'react';
import './App.scss';

import { Good } from './types/Good';

import { GoodsList } from './GoodsList';

import { getAll, get5First, getRedGoods } from './api/goods';

export const App: React.FC = () => {
  const [goods, setGoods] = React.useState<Good[]>([]);

  const loadAllGoods = async () => {
    try {
      const allGoods = await getAll();

      setGoods(allGoods);
    } catch (error) {}
  };

  const loadFirstFiveGoods = async () => {
    try {
      const firstFiveGoods = await get5First();

      setGoods(firstFiveGoods);
    } catch (error) {}
  };

  const loadRedGoods = async () => {
    try {
      const redGoods = await getRedGoods();

      setGoods(redGoods);
    } catch (error) {}
  };

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button type="button" data-cy="all-button" onClick={loadAllGoods}>
        Load all goods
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
    </div>
  );
};
