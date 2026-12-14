import React from 'react';
import { Good } from './types/Good';
import { memo } from 'react';
type Props = {
  goods: Good[];
};

export const GoodsList: React.FC<Props> = memo(function GoodsList({
  goods,
}: Props) {
  return (
    <ul>
      {goods.map(good => (
        <li key={good.id} data-cy="good" style={{ color: good.color }}>
          {good.name}
        </li>
      ))}
    </ul>
  );
});
