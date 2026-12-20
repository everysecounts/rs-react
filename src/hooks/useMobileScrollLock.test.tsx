import { render } from '@testing-library/react';
import { useMobileScrollLock } from './useMobileScrollLock';

function HookHarness({ isOpen }: { isOpen: boolean }) {
  useMobileScrollLock(isOpen);
  return <p>Content</p>;
}

const originalMatchMedia = window.matchMedia;

afterEach(() => {
  document.body.style.overflow = '';
  if (originalMatchMedia) {
    window.matchMedia = originalMatchMedia;
  } else {
    Reflect.deleteProperty(window, 'matchMedia');
  }
});

describe('useMobileScrollLock on mobile when open', () => {
  it('locks body scrolling on mobile while the detail panel is open', () => {
    const listeners = new Set<EventListener>();
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      media: '(max-width: 900px)',
      addEventListener: (_: string, listener: EventListener) => listeners.add(listener),
      removeEventListener: (_: string, listener: EventListener) => listeners.delete(listener),
    }) as unknown as typeof window.matchMedia;

    const { unmount } = render(<HookHarness isOpen />);

    expect(document.body.style.overflow).toBe('hidden');
    unmount();
    expect(document.body.style.overflow).toBe('');
    expect(listeners.size).toBe(0);
  });
});

describe('useMobileScrollLock when panel is closed', () => {
  it('preserves the existing overflow style when the panel is closed', () => {
    document.body.style.overflow = 'scroll';
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
      media: '(max-width: 900px)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }) as unknown as typeof window.matchMedia;

    render(<HookHarness isOpen={false} />);

    expect(document.body.style.overflow).toBe('scroll');
  });
});

describe('useMobileScrollLock on desktop', () => {
  it('does not lock scrolling on desktop', () => {
    document.body.style.overflow = 'auto';
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      media: '(max-width: 900px)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }) as unknown as typeof window.matchMedia;

    render(<HookHarness isOpen />);

    expect(document.body.style.overflow).toBe('auto');
  });
});
