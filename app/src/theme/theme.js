import { createTheme } from '@mui/material/styles';

// AirBnB-inspired minimalist theme for Marie life coach app
const theme = createTheme({
  palette: {
    primary: {
      main: '#FF5A5F',
      light: '#FF8A8F',
      dark: '#E04A4F',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#484848',
      light: '#767676',
      dark: '#222222',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FAFAFA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#222222',
      secondary: '#484848',
      disabled: '#B0B0B0',
    },
    grey: {
      50: '#FAFAFA',
      100: '#F5F5F5',
      200: '#EEEEEE',
      300: '#E0E0E0',
      400: '#BDBDBD',
      500: '#9E9E9E',
      600: '#757575',
      700: '#616161',
      800: '#484848',
      900: '#222222',
    },
    success: {
      main: '#00A699',
      light: '#4DD0C5',
      dark: '#007A70',
    },
    error: {
      main: '#FF5A5F',
      light: '#FF8A8F',
      dark: '#E04A4F',
    },
    warning: {
      main: '#FFB400',
      light: '#FFC233',
      dark: '#CC9000',
    },
    divider: '#EBEBEB',
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.01562em',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: '-0.00833em',
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.125rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.5,
      color: '#767676',
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0px 1px 3px rgba(0, 0, 0, 0.08)',
    '0px 2px 6px rgba(0, 0, 0, 0.08)',
    '0px 4px 12px rgba(0, 0, 0, 0.08)',
    '0px 6px 16px rgba(0, 0, 0, 0.10)',
    '0px 8px 20px rgba(0, 0, 0, 0.10)',
    '0px 10px 24px rgba(0, 0, 0, 0.12)',
    '0px 12px 28px rgba(0, 0, 0, 0.12)',
    '0px 14px 32px rgba(0, 0, 0, 0.14)',
    '0px 16px 36px rgba(0, 0, 0, 0.14)',
    '0px 18px 40px rgba(0, 0, 0, 0.16)',
    '0px 20px 44px rgba(0, 0, 0, 0.16)',
    '0px 22px 48px rgba(0, 0, 0, 0.18)',
    '0px 24px 52px rgba(0, 0, 0, 0.18)',
    '0px 26px 56px rgba(0, 0, 0, 0.20)',
    '0px 28px 60px rgba(0, 0, 0, 0.20)',
    '0px 30px 64px rgba(0, 0, 0, 0.22)',
    '0px 32px 68px rgba(0, 0, 0, 0.22)',
    '0px 34px 72px rgba(0, 0, 0, 0.24)',
    '0px 36px 76px rgba(0, 0, 0, 0.24)',
    '0px 38px 80px rgba(0, 0, 0, 0.26)',
    '0px 40px 84px rgba(0, 0, 0, 0.26)',
    '0px 42px 88px rgba(0, 0, 0, 0.28)',
    '0px 44px 92px rgba(0, 0, 0, 0.28)',
    '0px 46px 96px rgba(0, 0, 0, 0.30)',
  ],
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 20px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.08)',
          },
        },
        contained: {
          '&:hover': {
            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.12)',
          },
        },
        outlined: {
          borderWidth: '2px',
          '&:hover': {
            borderWidth: '2px',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.08)',
          border: '1px solid #EBEBEB',
          '&:hover': {
            boxShadow: '0px 6px 16px rgba(0, 0, 0, 0.10)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
        elevation1: {
          boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.08)',
        },
        elevation2: {
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
        },
        elevation3: {
          boxShadow: '0px 6px 16px rgba(0, 0, 0, 0.10)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '& fieldset': {
              borderColor: '#EBEBEB',
            },
            '&:hover fieldset': {
              borderColor: '#B0B0B0',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#FF5A5F',
              borderWidth: '2px',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          height: 8,
          backgroundColor: '#EBEBEB',
        },
        bar: {
          borderRadius: 4,
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#B0B0B0',
          '&.Mui-checked': {
            color: '#FF5A5F',
          },
        },
      },
    },
  },
});

export default theme;
