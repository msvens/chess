/**
 * Light/dark theme, from mellow-ui. A module singleton so the pre-paint script in
 * `app.html` and the app share one source (localStorage key `theme`).
 *
 * The default is DARK and the OS setting is not followed: an explicit choice in
 * localStorage wins, otherwise dark. `app.html` must keep the same default.
 * The root layout calls `theme.init()` on mount.
 */
import { createTheme } from '@msvens/mellow-ui';

export type { Theme } from '@msvens/mellow-ui';

export const theme = createTheme({ default: 'dark' });
