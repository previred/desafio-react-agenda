// Polyfills and global mocks for test environment
import '@testing-library/jest-dom';
Object.defineProperty(globalThis, 'matchMedia', {
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

// Optional: mock for IntersectionObserver if later needed
class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// @ts-ignore
globalThis.IntersectionObserver = MockIntersectionObserver;
