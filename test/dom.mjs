// A page for the component tests. It has to be in place before Testing Library loads, so a test imports this one first.
import { JSDOM } from 'jsdom'

export const { window } = new JSDOM('<!doctype html><html><body></body></html>', { pretendToBeVisual: true, url: 'http://localhost' })
// jsdom has neither of these. Base UI builds the one on a click and measures its popups with the other.
window.PointerEvent ??= class PointerEvent extends window.MouseEvent {}
window.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} }
for (const name of ['document', 'Element', 'HTMLElement', 'HTMLInputElement', 'HTMLTextAreaElement', 'Node', 'Event', 'KeyboardEvent', 'MouseEvent', 'PointerEvent',
  'MutationObserver', 'ResizeObserver', 'getComputedStyle', 'DocumentFragment', 'requestAnimationFrame', 'cancelAnimationFrame']) {
  globalThis[name] = window[name]
}
globalThis.window = window
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true })
globalThis.IS_REACT_ACT_ENVIRONMENT = true
