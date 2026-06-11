import { createTheme } from '@mui/material'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00e5ff' },
    secondary: { main: '#ff1744' },
    background: {
      default: '#0a0e1a',
      paper: '#0d1224',
    },
    success: { main: '#00e676' },
    warning: { main: '#ff9100' },
    error: { main: '#ff1744' },
    text: {
      primary: '#e8eaf6',
      secondary: '#90a4ae',
    },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid rgba(0,229,255,0.1)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 600 },
      },
    },
  },
})

export default theme
