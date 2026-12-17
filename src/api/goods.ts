import { Good } from '../types/Good';

// eslint-disable-next-line
const API_URL = `https://mate-academy.github.io/react_dynamic-list-of-goods/goods.json`;

export function getAll(): Promise<Good[]> {
  return fetch(API_URL).then(response => response.json());
}

export const get5First = () => {
  return getAll().then(goods => {
    // sort and get the first 5
    const NN = [...goods];

    return NN.sort((a, b) => a.name.localeCompare(b.name)).slice(0, 5);
  });
};

export const getRed = () => {
  return getAll().then(goods => {
    return goods.filter(item => item.color === 'red');
  });
};
