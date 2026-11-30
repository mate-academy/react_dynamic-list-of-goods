/* eslint-disable prettier/prettier */
import React from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';

import { getAll, get5First, getRed } from './api/goods';
import { Good } from './types/Good';


type State = {
  goods: Good[];
};

export class App extends React.Component<{}, State> {
  state: State = {
    goods: []
  };

  loadGood = (loader: () => Promise<Good[]>) => {
    loader().then(goods => {
      this.setState(() => ({ goods }));
    });
  };

  render(): React.ReactNode {
    const { goods } = this.state;

    return (
      <div className="App">
        <h1>Dynamic list of Goods</h1>

        <button
          type="button"
          data-cy="all-button"
          onClick={() => this.loadGood(getAll)}
        >
          Load all goods
        </button>

        <button
          type="button"
          data-cy="first-five-button"
          onClick={() => this.loadGood(get5First)}
        >
          Load 5 first goods
        </button>

        <button
          type="button"
          data-cy="red-button"
          onClick={()=> this.loadGood(getRed)}
        >
          Load red goods
        </button>

        <GoodsList goods={goods} />
      </div>
    );
  }
};
