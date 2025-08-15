import React from 'react';
import { ThemeProvider } from 'styled-components';
import { lightPeacockTheme, Theme } from './index';

interface CricketThemeProviderProps {
  children: React.ReactNode;
  theme?: Theme;
}

export const CricketThemeProvider: React.FC<CricketThemeProviderProps> = ({
  children,
  theme = lightPeacockTheme,
}) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};
