import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { useLocalStorage } from './useLocalStorage';

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

it('reads a stored value', () => {
  window.localStorage.setItem('test-key', JSON.stringify('London'));

  const { result } = renderHook(() => useLocalStorage('test-key', isString));

  expect(result.current.read()).toBe('London');
});

it('returns null when the key does not exist', () => {
  const { result } = renderHook(() => useLocalStorage('missing', isString));

  expect(result.current.read()).toBeNull();
});

it('returns null for invalid stored data', () => {
  window.localStorage.setItem('test-key', JSON.stringify(123));

  const { result } = renderHook(() => useLocalStorage('test-key', isString));

  expect(result.current.read()).toBeNull();
});

it('returns null when stored JSON is invalid', () => {
  window.localStorage.setItem('test-key', '{invalid json');

  const { result } = renderHook(() => useLocalStorage('test-key', isString));

  expect(result.current.read()).toBeNull();
});

it('writes a value to localStorage', () => {
  const { result } = renderHook(() => useLocalStorage('test-key', isString));

  let writeResult = false;

  act(() => {
    writeResult = result.current.write('Paris');
  });

  expect(writeResult).toBe(true);
  expect(window.localStorage.getItem('test-key')).toBe('"Paris"');
});

it('returns false when localStorage writing fails', () => {
  const setItemSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Storage full', 'QuotaExceededError');
  });

  const { result } = renderHook(() => useLocalStorage('test-key', isString));

  let writeResult = true;

  act(() => {
    writeResult = result.current.write('Paris');
  });

  expect(writeResult).toBe(false);
  expect(setItemSpy).toHaveBeenCalled();
});

it('returns null when localStorage reading fails', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('Storage unavailable');
  });

  const { result } = renderHook(() => useLocalStorage('test-key', isString));

  expect(result.current.read()).toBeNull();
});
