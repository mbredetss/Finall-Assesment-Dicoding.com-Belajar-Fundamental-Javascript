import { describe, it } from 'node:test';
import assert from 'node:assert';
import sum from './index.js'

describe('Calculator', () => {
  it('Harus menjumlahkan dengan benar', () => {
    const paramA = 4;
    const paramB = 3;

    const actualValue = sum(paramA, paramB);

    const expectedValue = 7;
    assert.equal(actualValue, expectedValue);
  });

  it('Harus mengembalikan 0 jika nilai parameter A kurang dari 0', () => {
    const paramA = -1;
    const paramB = 4;

    const actualValue = sum(paramA, paramB);

    const expectedValue = 0;
    assert.equal(actualValue, expectedValue);
  });

  it('Harus mengembalikan 0 jika nilai parameter B kurang dari 0', () => {
    const paramA = 4;
    const paramB = -1;

    const actualValue = sum(paramA, paramB);

    const expectedValue = 0;
    assert.equal(actualValue, expectedValue);
  });

  it('Harus mengembalikan 0 jika nilai parameter A tidak bertipe number', () => {
    const paramA = '4';
    const paramB = -1;

    const actualValue = sum(paramA, paramB);

    const expectedValue = 0;
    assert.equal(actualValue, expectedValue);
  });

  it('Harus mengembalikan 0 jika nilai parameter B tidak bertipe number', () => {
    const paramA = 4;
    const paramB = '1';

    const actualValue = sum(paramA, paramB);

    const expectedValue = 0;
    assert.equal(actualValue, expectedValue);
  });
});