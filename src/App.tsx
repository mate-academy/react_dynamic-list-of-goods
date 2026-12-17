import './App.scss';
import GoodsList from './GoodsList';
import type { Good } from './types/Good';
import { useState } from 'react';
import { getAll, get5First, getRedGoods } from './api/goods';

export const App: React.FC = () => {
  const [goods, setGoods] = useState<Good[]>([]);
  const [isError, setIsError] = useState(false);

  function getGoods(loadFn: () => Promise<Good[]>) {
    setIsError(false);

    return loadFn()
      .then(items => {
        setGoods(items);
      })
      .catch(() => {
        setIsError(true);
      });
  }

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button
        type="button"
        data-cy="all-button"
        onClick={() => getGoods(getAll)}
      >
        Load all goods
      </button>

      <button
        type="button"
        data-cy="first-five-button"
        onClick={() => getGoods(get5First)}
      >
        Load 5 first goods
      </button>

      <button
        type="button"
        data-cy="red-button"
        onClick={() => getGoods(getRedGoods)}
      >
        Load red goods
      </button>

      {isError ? (
        <div className="notification is-danger">
          Sorry, something went wrong!
        </div>
      ) : (
        <GoodsList goods={goods} />
      )}
    </div>
  );
};
