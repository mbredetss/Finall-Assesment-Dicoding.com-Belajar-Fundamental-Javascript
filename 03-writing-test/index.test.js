import { test } from 'node:test';
import assert from 'node:assert'
import { sum } from './index.js';

test('harus menjumlahkan dengan benar', () => {
  // Arrange
  const operan1 = 4;
  const operan2 = 2;

  // Action
  const actualValue = sum(operan1, operan2);

  // Assert
  const expectedValue = 6;
  assert.equal(actualValue, expectedValue);
});