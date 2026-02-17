// // ==============================|| PRESET THEME - DEFAULT ||============================== //

// export default function Default(colors) {
//   const { blue, red, gold, cyan, green, grey } = colors;
//   const greyColors = {
//     0: grey[0],
//     50: grey[1],
//     100: grey[2],
//     200: grey[3],
//     300: grey[4],
//     400: grey[5],
//     500: grey[6],
//     600: grey[7],
//     700: grey[8],
//     800: grey[9],
//     900: grey[10],
//     A50: grey[15],
//     A100: grey[11],
//     A200: grey[12],
//     A400: grey[13],
//     A700: grey[14],
//     A800: grey[16]
//   };
//   const contrastText = '#fff';

//   return {
//     primary: {
//       lighter: blue[0],
//       100: blue[1],
//       200: blue[2],
//       light: blue[3],
//       400: blue[4],
//       main: blue[5],
//       dark: blue[6],
//       700: blue[7],
//       darker: blue[8],
//       900: blue[9],
//       contrastText
//     },
//     secondary: {
//       lighter: greyColors[100],
//       100: greyColors[100],
//       200: greyColors[200],
//       light: greyColors[300],
//       400: greyColors[400],
//       main: greyColors[500],
//       600: greyColors[600],
//       dark: greyColors[700],
//       800: greyColors[800],
//       darker: greyColors[900],
//       A100: greyColors[0],
//       A200: greyColors.A400,
//       A300: greyColors.A700,
//       contrastText: greyColors[0]
//     },
//     error: {
//       lighter: red[0],
//       light: red[2],
//       main: red[4],
//       dark: red[7],
//       darker: red[9],
//       contrastText
//     },
//     warning: {
//       lighter: gold[0],
//       light: gold[3],
//       main: gold[5],
//       dark: gold[7],
//       darker: gold[9],
//       contrastText: greyColors[100]
//     },
//     info: {
//       lighter: cyan[0],
//       light: cyan[3],
//       main: cyan[5],
//       dark: cyan[7],
//       darker: cyan[9],
//       contrastText
//     },
//     success: {
//       lighter: green[0],
//       light: green[3],
//       main: green[5],
//       dark: green[7],
//       darker: green[9],
//       contrastText
//     },
//     grey: greyColors
//   };
// }

// ==============================|| PRESET THEME - DEFAULT (Purple + Gold) ||============================== //

export default function Default() {
  // Brand scales (tweak if different shades are preferred)
  const purple = {
    0:  '#F6EDFF',
    1:  '#EAD6FF',
    2:  '#D9B6FF',
    3:  '#C590FA',
    4:  '#B56FF0',
    5:  '#9C43DD', // main
    6:  '#8731C4',
    7:  '#6F27A2',
    8:  '#56207E',
    9:  '#3B1555'
  };

  const gold = {
    0:  '#FFF7DB',
    1:  '#FFECA9',
    2:  '#FFE070',
    3:  '#FFD237',
    4:  '#F9C71F',
    5:  '#F0C21A', // main
    6:  '#D6A814',
    7:  '#B7890D',
    8:  '#8F6909',
    9:  '#5E4305'
  };

  const red = {
    0:  '#FDE7E9',
    2:  '#F6A6AE',
    4:  '#E53935',
    7:  '#B71C1C',
    9:  '#7F1111'
  };

  const cyan = {
    0:  '#E6F7FF',
    3:  '#7BD3FF',
    5:  '#29B6F6',
    7:  '#0277BD',
    9:  '#004A75'
  };

  const green = {
    0:  '#E3F7EC',
    3:  '#98E1B8',
    5:  '#2E7D32',
    7:  '#1B5E20',
    9:  '#0F3A13'
  };

  const grey = {
    0:  '#FFFFFF',
    1:  '#F7F7F8',
    2:  '#EAECEF',
    3:  '#D5D9DE',
    4:  '#B8BFC7',
    5:  '#9AA3AD',
    6:  '#7E8690',
    7:  '#5F6670',
    8:  '#424850',
    9:  '#1E2227',
    11: '#F2F3F5',
    12: '#D9DDE2',
    13: '#A4ABB3',
    14: '#4E545C',
    15: '#FAFAFB',
    16: '#111418'
  };

  const greyColors = {
    0: grey[0],
    50: grey[1],
    100: grey[2],
    200: grey[3],
    300: grey[4],
    400: grey[5],
    500: grey[6],
    600: grey[7],
    700: grey[8],
    800: grey[9],
    900: '#0B0D10',
    A50: grey[15],
    A100: grey[11],
    A200: grey[12],
    A400: grey[13],
    A700: grey[14],
    A800: grey[16]
  };

  const contrastText = '#ffffff';

  return {
    primary: {
      lighter: purple[0],
      100: purple[1],
      200: purple[2],
      light: purple[3],
      400: purple[4],
      main: purple[5],
      dark: purple[6],
      700: purple[7],
      darker: purple[8],
      900: purple[9],
      contrastText
    },
    secondary: {
      lighter: gold[0],
      100: gold[1],
      200: gold[2],
      light: gold[3],
      400: gold[4],
      main: gold[5],
      600: gold[6],
      dark: gold[7],
      800: gold[8],
      darker: gold[9],
      A100: greyColors[0],
      A200: greyColors.A400,
      A300: greyColors.A700,
      contrastText: '#0A0A0A'
    },
    error: {
      lighter: red[0],
      light: red[2],
      main: red[4],
      dark: red[7],
      darker: red[9],
      contrastText
    },
    warning: {
      lighter: gold[0],
      light: gold[3],
      main: gold[5],
      dark: gold[7],
      darker: gold[9],
      contrastText: greyColors[100]
    },
    info: {
      lighter: cyan[0],
      light: cyan[3],
      main: cyan[5],
      dark: cyan[7],
      darker: cyan[9],
      contrastText
    },
    success: {
      lighter: green[0],
      light: green[3],
      main: green[5],
      dark: green[7],
      darker: green[9],
      contrastText
    },
    grey: greyColors
  };
}







