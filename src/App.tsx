import React, { useRef, useState } from 'react';
import './App.scss';
import { GoodsList } from './GoodsList';
import { Good } from './types/Good';
import { getAll, get5First, getRedGoods } from './api/goods';

export const App: React.FC = () => {
  const [goods, setGoods] = useState<Good[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const requestIdRef = useRef(0);

  const loadGoods = (loader: () => Promise<Good[]>) => {
    const currentRequestId = ++requestIdRef.current;

    setIsLoading(true);
    setErrorMessage(null);

    loader()
      .then(loadedGoods => {
        if (currentRequestId === requestIdRef.current) {
          setGoods(loadedGoods);
        }
      })
      .catch((error: unknown) => {
        if (currentRequestId === requestIdRef.current) {
          const message =
            error instanceof Error ? error.message : 'Unknown fetch error';

          setErrorMessage(message);
        }
      })
      .finally(() => {
        if (currentRequestId === requestIdRef.current) {
          setIsLoading(false);
        }
      });
  };

  return (
    <div className="App">
      <h1>Dynamic list of Goods</h1>

      <button
        type="button"
        data-cy="all-button"
        onClick={() => loadGoods(getAll)}
      >
        Load all goods
      </button>

      <button
        type="button"
        data-cy="first-five-button"
        onClick={() => loadGoods(get5First)}
      >
        Load 5 first goods
      </button>

      <button
        type="button"
        data-cy="red-button"
        onClick={() => loadGoods(getRedGoods)}
      >
        Load red goods
      </button>

      {isLoading && <p>Loading...</p>}
      {errorMessage && <p role="alert">{errorMessage}</p>}

      <GoodsList goods={goods} />
    </div>
  );
};
