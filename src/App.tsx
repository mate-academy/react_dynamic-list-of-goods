import React, { useState } from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';
import { Good } from './types/Good';

import * as goodsAPI from './api/goods';

export const App: React.FC = () => {
  const [goods, setGoods] = useState<Good[]>([]);

  const handleGoods = () => {
    goodsAPI.getAll().then(setGoods);
  }

  const handleFirstFiveGoods = () => {
    goodsAPI.get5First().then(setGoods);
  }

  const handleRedGoods = () => {
    goodsAPI.getRedGoods().then(setGoods);
  }

  return (
  <div className="App">
    <h1>Dynamic list of Goods</h1>

    <button type="button" data-cy="all-button" onClick={handleGoods}>
      Load all goods
    </button>

    <button type="button" data-cy="first-five-button" onClick={handleFirstFiveGoods}>
      Load 5 first goods
    </button>

    <button type="button" data-cy="red-button" onClick={handleRedGoods}>
      Load red goods
    </button>

    <GoodsList goods={goods} />
  </div>
  );
}
