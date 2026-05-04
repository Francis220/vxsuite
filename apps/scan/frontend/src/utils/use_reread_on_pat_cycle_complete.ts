import React from 'react';
import { Keybinding } from '@votingworks/ui';

const FOCUSABLE_BUTTON_SELECTOR = [
  'button:not([aria-hidden="true"]):not([disabled]):not([tabindex="-1"])',
  '[role="button"]:not([aria-hidden="true"]):not([disabled]):not([tabindex="-1"])',
].join(', ');

/**
 * On voter-facing screens that read content aloud on load, this hook re-reads
 * the page content when the voter finishes cycling through the screen's
 * buttons via PAT navigation, so they're reminded of the screen they're on.
 */
export function useRereadOnPatCycleComplete(enabled: boolean): void {
  const justRereadRef = React.useRef(false);

  React.useEffect(() => {
    if (!enabled) {
      justRereadRef.current = false;
      return undefined;
    }

    function handlePatMove(event: KeyboardEvent) {
      if (event.repeat) return;
      if (event.key !== Keybinding.PAT_MOVE) return;

      // After we re-read, let the next PAT_MOVE wrap focus to the first
      // button as normal.
      if (justRereadRef.current) {
        justRereadRef.current = false;
        return;
      }

      const focusableButtons = document.querySelectorAll<HTMLElement>(
        FOCUSABLE_BUTTON_SELECTOR
      );
      if (focusableButtons.length === 0) return;

      const lastButton = focusableButtons[focusableButtons.length - 1];
      if (document.activeElement !== lastButton) return;

      event.stopImmediatePropagation();
      event.preventDefault();
      justRereadRef.current = true;

      // Dispatch a click on <main> so the screen reader re-reads the
      // UiString descendants of the page content.
      document
        .querySelector('main')
        ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }

    document.addEventListener('keydown', handlePatMove, { capture: true });
    return () =>
      document.removeEventListener('keydown', handlePatMove, {
        capture: true,
      });
  }, [enabled]);
}
