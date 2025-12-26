import { createTheme, type ThemeOptions } from '@mui/material/styles';
import {palette, darkPalette } from './palette';
import typography from './typography';

const themeOptions: ThemeOptions = {
  typography,
  colorSchemes: {
    light: {
        palette
    },
    dark: {
        palette: darkPalette
    }
  },
  cssVariables: {
    colorSchemeSelector: 'class'
  }
};

const theme = createTheme(themeOptions);

export default theme;