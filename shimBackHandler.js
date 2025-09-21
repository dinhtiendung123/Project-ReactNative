// shimBackHandler.js
// Put this as EARLY as possible in your app start (before other imports that may use BackHandler).

import { BackHandler } from 'react-native';

if (typeof BackHandler.removeEventListener !== 'function') {
  // Map handler function -> subscription so removeEventListener(handler) can work.
  const handlerMap = new Map();

  // Keep original addEventListener
  const originalAdd = BackHandler.addEventListener?.bind(BackHandler);

  // Override addEventListener to capture subscription returned
  BackHandler.addEventListener = (eventName, handler) => {
    // Call original
    const sub = originalAdd ? originalAdd(eventName, handler) : { remove: () => {} };

    try {
      // store subscription by handler reference
      handlerMap.set(handler, sub);
    } catch (e) {
      // ignore
    }

    return sub;
  };

  // Provide backwards-compatible removeEventListener
  BackHandler.removeEventListener = (eventName, handler) => {
    try {
      const sub = handlerMap.get(handler);
      if (sub && typeof sub.remove === 'function') {
        sub.remove();
      } else if (typeof BackHandler.remove === 'function') {
        // fallback if RN provides BackHandler.remove (some versions)
        try {
          BackHandler.remove(eventName, handler);
        } catch (e) {
          // ignore
        }
      }
    } catch (e) {
      // avoid crashing here
      // console.warn('shim BackHandler.removeEventListener failed', e);
    } finally {
      handlerMap.delete(handler);
    }
  };

  // Optional: keep a debug flag
  // console.log('[shimBackHandler] installed compatibility shim for removeEventListener');
}
