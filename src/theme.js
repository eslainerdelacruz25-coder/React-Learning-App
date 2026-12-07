import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#a855f7",
      light: "#c084fc",
      dark: "#7c3aed"
    },
    secondary: {
      main: "#22d3ee"
    },
    success: {
      main: "#2dd4bf"
    },
    warning: {
      main: "#fb923c"
    },
    error: {
      main: "#fb7185"
    },
    background: {
      default: "#060814",
      paper: "#0d1326"
    },
    text: {
      primary: "#f8fafc",
      secondary: "#a5b4cf"
    },
    divider: "rgba(168, 85, 247, 0.16)"
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    h1: { fontWeight: 800, letterSpacing: "-0.03em" },
    h2: { fontWeight: 700, letterSpacing: "-0.025em" },
    h3: { fontWeight: 700, letterSpacing: "-0.025em" },
    h4: { fontWeight: 700, letterSpacing: "-0.02em" },
    h5: { fontWeight: 700, letterSpacing: "-0.015em" },
    h6: { fontWeight: 600, letterSpacing: "-0.01em" },
    button: {
      fontWeight: 600,
      textTransform: "none",
      letterSpacing: "-0.01em"
    }
  },
  shape: {
    borderRadius: 14
  },
  components: {
    MuiStack: {
      defaultProps: {
        useFlexGap: true
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: "none",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          lineHeight: 1.2,
          "&:hover": {
            boxShadow: "none"
          }
        },
        startIcon: {
          marginLeft: 0,
          marginRight: 10,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center"
        },
        endIcon: {
          marginLeft: 10,
          marginRight: 0,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center"
        }
      }
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center"
        },
        positionStart: {
          marginRight: 12
        },
        positionEnd: {
          marginLeft: 10
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none"
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: "rgba(6, 9, 22, 0.72)",
          transition:
            "border-color 0.22s ease, box-shadow 0.22s ease, background-color 0.22s ease",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(168, 85, 247, 0.22)"
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(34, 211, 238, 0.65)"
          },
          "&.Mui-focused": {
            backgroundColor: "rgba(8, 12, 28, 0.92)",
            boxShadow:
              "0 0 0 3px rgba(168, 85, 247, 0.22), 0 0 18px rgba(34, 211, 238, 0.14)",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#22d3ee",
              borderWidth: "1px"
            }
          }
        }
      }
    }
  }
});

export default theme;
