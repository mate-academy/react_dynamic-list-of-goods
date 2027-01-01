import React, { useState } from "react";
import "./App.scss";
import { GoodsList } from "./GoodsList";
import { getAll, get5First, getRedGoods } from "./api/goods";
import { Good } from "./types/Good";

// import { getAll, get5First, getRed } from './api/goods';
// or
// import * as goodsAPI from './api/goods';

export const App: React.FC = React.memo(() => {
  const [goods, setGoods] = useState<Good[]>([]);

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button
        type="button"
        data-cy="all-button"
        onClick={() => {
          getAll()
            .then((loadedGoods) => {
              setGoods(loadedGoods);
            })
            .catch(() => {
              // Handle the error
            });
        }}
      >
        Load all goods
      </button>

      <button
        type="button"
        data-cy="first-five-button"
        onClick={() => {
          get5First()
            .then((loadedGoods) => {
              setGoods(loadedGoods);
            })
            .catch(() => {
              // Handle the error
            });
        }}
      >
        Load 5 first goods
      </button>

      <button
        type="button"
        data-cy="red-button"
        onClick={() => {
          getRedGoods()
            .then((loadedGoods) => {
              setGoods(loadedGoods);
            })
            .catch(() => {
              // Handle the error
            });
        }}
      >
        Load red goods
      </button>

      <GoodsList goods={goods} />
    </div>
  );
});
App.displayName = "App";
