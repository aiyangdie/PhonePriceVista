import { render, screen, cleanup } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';
import { getProxyImageUrl } from './services/api';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test('keeps local product images on the site', () => {
  expect(getProxyImageUrl('models/sample.jpg')).toBe('/models/sample.jpg?v=3');
  expect(getProxyImageUrl(undefined)).toBeUndefined();
});

test('offers search when only the built-in catalogue is available', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  render(<App />);
  expect(await screen.findByPlaceholderText(/搜索手机型号/, {}, { timeout: 5000 })).toBeInTheDocument();
}, 10000);
