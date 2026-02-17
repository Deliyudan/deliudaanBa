// material-ui
import { useTheme } from '@mui/material/styles';
import logoPng from '../../assets/images/logistic_logo.png';

/**
 * if you want to use image instead of <svg> uncomment following.
 *
 * import logoIconDark from 'assets/images/logo-icon-dark.svg';
 * import logoIcon from 'assets/images/logo-icon.svg';
 * import { ThemeMode } from 'config';
 *
 */

// ==============================|| LOGO ICON SVG ||============================== //

export default function LogoIcon() {
  const theme = useTheme();

  return (
    /**
     * if you want to use image instead of svg uncomment following, and comment out <svg> element.
     *
     * <img src={theme.palette.mode === ThemeMode.DARK ? logoIconDark : logoIcon} alt="Mantis" width="100" />
     *
     */
   <img 
         src={logoPng} 
         alt="Evargo Services"
         width="70"
         // height="60"
         style={{ filter: theme.palette.mode === 'dark' ? 'invert(1)' : 'none',  }} 
       />
  );
}




// import { useTheme } from '@mui/material/styles';
// import logoPng from 'assets/images/logistic_logo.png'; // put your file inside assets/images

// export default function LogoIcon() {
//   const theme = useTheme();

//   return (
//     <img 
//       src={logoPng} 
//       alt="Evargo Services" 
//       width="150" 
//       style={{ filter: theme.palette.mode === 'dark' ? 'invert(1)' : 'none' }} 
//     />
//   );
// }

