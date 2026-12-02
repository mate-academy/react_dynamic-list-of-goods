import React, { useState } from 'react';
import './App.scss';
import { MemoizedGoodsList } from './GoodsList';

// import { getAll, get5First, getRed } from './api/goods';
// or
import * as goodsAPI from './api/goods';
import { Good } from './types/Good';

export const App: React.FC = () => {
  const [goods, setGoods] = useState<Good[]>([]);

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button
        type="button"
        data-cy="all-button"
        onClick={() => {
          goodsAPI.getAll().then(element => setGoods(element));
        }}
      >
        Load All Goods
      </button>

      <button
        type="button"
        data-cy="first-five-button"
        onClick={() => {
          goodsAPI.get5First().then(element => setGoods(element));
        }}
      >
        Load 5 first goods
      </button>

      <button
        type="button"
        data-cy="red-button"
        onClick={() => {
          goodsAPI.getRedGoods().then(element => setGoods(element));
        }}
      >
        Load red goods
      </button>

      <MemoizedGoodsList goods={goods} />
    </div>
  );
};
