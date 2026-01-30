import { lightColors, darkColors } from './colors';

export const getTheme = (isDark) => ({
  colors: isDark ? darkColors : lightColors,
});
