/* eslint-disable prettier/prettier */
import React from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';

import { getAll, get5First, getRed } from './api/goods';
import { Good } from './types/Good';


type State = {
  goods: Good[];
  errorMessage: string;
};

export class App extends React.Component<{}, State> {
  state: State = {
    goods: [],
    errorMessage: '',
  };

  loadGood = (loader: () => Promise<Good[]>) => {
    this.setState(() => ({ errorMessage: '' }));

    loader()
      .then(goods => {
        this.setState(() => ({ goods }));
      })
      .catch(()=> {
        this.setState(()=> ({errorMessage: 'Failing to load goods'}));
      });
  };

  handleLoadAll = () => this.loadGood(getAll);

  handleLoadFirstFive = () => this.loadGood(get5First);

  handleLoadRed = () => this.loadGood(getRed);

  render(): React.ReactNode {
    const { goods, errorMessage } = this.state;

    return (
      <div className="App">
        <h1>Dynamic list of Goods</h1>

        <button
          type="button"
          data-cy="all-button"
          onClick={this.handleLoadAll}
        >
          Load all goods
        </button>

        <button
          type="button"
          data-cy="first-five-button"
          onClick={this.handleLoadFirstFive}
        >
          Load 5 first goods
        </button>

        <button
          type="button"
          data-cy="red-button"
          onClick={this.handleLoadRed}
        >
          Load red goods
        </button>

        {errorMessage && <p>{errorMessage}</p>}

        <GoodsList goods={goods} />
      </div>
    );
  }
};
