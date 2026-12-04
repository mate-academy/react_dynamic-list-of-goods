import { Good } from '../types/Good';

// eslint-disable-next-line
const API_URL = `https://mate-academy.github.io/react_dynamic-list-of-goods/goods.json`;

export function getAll(): Promise<Good[]> {
  return fetch(API_URL).then(response => {
    if (!response.ok) {
      throw new Error('Failed to load goods');
    }

    return response.json();
  });
}

export const get5First = () => {
  return getAll().then(goods => {
    const goodsSorted = goods.sort((titleA, titleB) => {
      return titleA.name.localeCompare(titleB.name);
    });
    const firstFive = goodsSorted.slice(0, 5);

    return firstFive;
  });
}; // sort and get the first 5

export const getRedGoods = () => {
  return getAll().then(goods => {
    return goods.filter(good => {
      return good.color === 'red';
    });
  }); // get only red
};
