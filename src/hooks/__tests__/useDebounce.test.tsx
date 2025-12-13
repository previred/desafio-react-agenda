import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useDebounce } from '../useDebounce';

describe('useDebounce', () => {
  it('debounces the value', async () => {
    const { result, rerender } = renderHook(({ value, delay }: any) => useDebounce(value, delay), {
      initialProps: { value: 'hello', delay: 200 },
    });

    expect(result.current).toBe('hello');

    // update value
    rerender({ value: 'hello world', delay: 200 });

    // Immediately should still be old value
    expect(result.current).toBe('hello');

    await new Promise((res) => setTimeout(res, 220));

    // after delay should update
    expect(result.current).toBe('hello world');
  });
});
