// import { bgcolor, fontSize } from '@mui/system';
// import { pad } from 'lodash-es';

import { padding } from '@mui/system';

// // ==============================|| OVERRIDES - DRAWER (Brand Purple–Gold) ||============================== //
// export default function Drawer(theme) {
//   // Brand colors
//   const purple = '#9C43DD';
//   const gold = '#F0C21A';

//   // Rail styling
//   const railBg = '#ecd5ffc9';
//   const railOverlay = `linear-gradient(10deg, rgba(156,67,221,0.08) 0%, rgba(240,194,26,0.06) 100%)`;

//   // States
//   const hoverBg = 'rgba(255,255,255,0.06)';
//   const selectedBg = 'rgba(156,67,221,0.20)';

//   return {
//     MuiDrawer: {
//       styleOverrides: {
//         paper: {
//           backgroundColor: railBg,
//           backgroundImage: railOverlay,
//           color: '#FFFFFF',
//           borderRight: '1px solid rgba(255,255,255,0.08)',
//           backdropFilter: 'saturate(120%) blur(2px)'
//         }
//       }
//     },

//     MuiList: {
//       styleOverrides: {
//         root: {
//           paddingTop: 8,
//           paddingBottom: 8
//         }
//       }
//     },

//     MuiListSubheader: {
//       styleOverrides: {
//         root: {
//           color: 'rgba(255,255,255,0.64)',
//           backgroundColor: 'transparent',
//           letterSpacing: 0.5,
//           fontWeight: 600,
//           textTransform: 'uppercase'
//         }
//       }
//     },

//     MuiListItemIcon: {
//       styleOverrides: {
//         root: {
//           paddingLeft: 10, // ← 10px extra on left
//           paddingRight: 10,

//           color: 'rgba(255,255,255,0.88)',
//           minWidth: 40
//         }
//       }
//     },

//     MuiListItemText: {
//       styleOverrides: {
//         primary: {
//           color: 'rgba(0, 0, 0, 1)',
//           fontWeight: 500
//         },
//         secondary: {
//           color: 'rgba(255,255,255,0.64)'
//         }
//       }
//     },

//     MuiListItemButton: {
//       styleOverrides: {
//         root: {
//           borderRadius: 10,
//           margin: '4px 8px',
//           padding: '0',
//           color: 'rgba(255,255,255,0.90)',
//           transition: 'background-color .18s ease, color .18s ease, box-shadow .18s ease',

//           '&:hover': {
//             backgroundColor: hoverBg
//           },

//           '&.Mui-selected': {
//             position: 'relative',
//             backgroundColor: selectedBg,
//             color: '#FFFFFF',
//             boxShadow: 'none',
//             border: 'none',
//             paddingRight: '10px'
//           },

//           '&.Mui-selected::before': {
//             content: '""',
//             position: 'absolute',
//             right: 4,
//             left: 'auto',
//             top: 8,
//             bottom: 8,
//             width: 3,
//             borderRadius: 3,
//             background: `linear-gradient(180deg, ${purple} 0%, ${gold} 100%)`
//           },

//           '&.Mui-focusVisible': {
//             outline: 'none',
//             boxShadow: 'none'
//           }
//         }
//       }
//     },

//     MuiDivider: {
//       styleOverrides: {
//         root: {
//           borderColor: 'rgba(255,255,255,0.10)'
//         }
//       }
//     },

//     MuiChip: {
//       styleOverrides: {
//         root: {
//           backgroundColor: 'rgba(255,255,255,0.16)',
//           color: '#FFFFFF',
//           height: 22,
//           border: '1px solid rgba(255,255,255,0.18)'
//         },
//         label: {
//           paddingLeft: 8,
//           paddingRight: 8
//         }
//       }
//     },

//     MuiSvgIcon: {
//       styleOverrides: {
//         root: {
//           color: 'inherit'
//         }
//       }
//     },

//     // Optional: scrollbar polish for Drawer
//     MuiCssBaseline: {
//       styleOverrides: {
//         '.MuiDrawer-paper::-webkit-scrollbar': {
//           width: 8
//         },
//         '.MuiDrawer-paper::-webkit-scrollbar-thumb': {
//           background: 'rgba(255,255,255,0.18)',
//           borderRadius: 8
//         },
//         '.MuiDrawer-paper::-webkit-scrollbar-thumb:hover': {
//           background: 'rgba(255,255,255,0.28)'
//         }
//       }
//     }
//   };
// }

// ==============================|| OVERRIDES - DRAWER (Brand Purple–Gold) ||============================== //
export default function Drawer(theme) {
  const purple = '#9C43DD';
  const gold = '#F0C21A';

  const railBg = '#ecd5ffc9';
  const railOverlay = `linear-gradient(10deg, rgba(156,67,221,0.08) 0%, rgba(240,194,26,0.06) 100%)`;

  const hoverBg = 'rgba(255,255,255,0.06)';
  const selectedBg = 'rgba(156,67,221,0.20)';

  return {
    /* ---------------- Drawer Rail ---------------- */
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: railBg,
          backgroundImage: railOverlay,
          color: '#000000',
          borderRight: '1px solid rgba(0,0,0,0.08)',
          backdropFilter: 'saturate(120%) blur(2px)'
        }
      }
    },

    /* ---------------- Lists ---------------- */
    MuiList: {
      styleOverrides: {
        root: {
          paddingTop: 8,
          paddingBottom: 8
        }
      }
    },

    MuiListSubheader: {
      styleOverrides: {
        root: {
          color: 'rgba(0,0,0,0.55)',
          backgroundColor: 'transparent',
          letterSpacing: 0.5,
          fontWeight: 600,
          textTransform: 'uppercase'
        }
      }
    },

    /* ---------------- Icons ---------------- */
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: 'unset', // ✅ CRITICAL FIX
          color: 'rgba(0,0,0,0.75)'
        }
      }
    },

    /* ---------------- Text ---------------- */
    MuiListItemText: {
      styleOverrides: {
        primary: {
          color: '#000000',
          fontWeight: 500,
          fontSize: '0.75rem',
          whiteSpace: 'nowrap' // ✅ avoid wrap glitch
        },
        secondary: {
          color: 'rgba(0,0,0,0.55)'
        }
      }
    },

    /* ---------------- Buttons ---------------- */
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 30,
          margin: '4px 8px',
          padding: 0, // ✅ layout handled in NavItem.jsx
          color: '#000000',
          transition: 'background-color .18s ease, color .18s ease',

          '&:hover': {
            backgroundColor: hoverBg
          },

          '&.Mui-selected': {
            backgroundColor: selectedBg,
            color: '#000000',
            boxShadow: 'none'
          },

          '&.Mui-selected::before': {
            display: 'none' // ✅ mini drawer safe
          }
        }
      }
    },

    /* ---------------- Divider ---------------- */
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(0,0,0,0.10)'
        }
      }
    },

    /* ---------------- Chip ---------------- */
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(0,0,0,0.08)',
          color: '#000000',
          height: 22,
          border: '1px solid rgba(0,0,0,0.12)'
        },
        label: {
          paddingLeft: 8,
          paddingRight: 8
        }
      }
    },

    /* ---------------- Icons inherit ---------------- */
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          color: 'inherit'
        }
      }
    },

    /* ---------------- Scrollbar ---------------- */
    MuiCssBaseline: {
      styleOverrides: {
        '.MuiDrawer-paper::-webkit-scrollbar': {
          width: 8
        },
        '.MuiDrawer-paper::-webkit-scrollbar-thumb': {
          background: 'rgba(0,0,0,0.18)',
          borderRadius: 8
        },
        '.MuiDrawer-paper::-webkit-scrollbar-thumb:hover': {
          background: 'rgba(0,0,0,0.28)'
        }
      }
    }
  };
}
