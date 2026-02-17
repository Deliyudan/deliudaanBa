import PropTypes from 'prop-types';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import NavItem from './NavItem';
import { useGetMenuMaster } from 'api/menu';

export default function NavGroup({ item }) {
  const { menuMaster } = useGetMenuMaster();
  const drawerOpen = menuMaster.isDashboardDrawerOpened;

  const children = item.children.map((menuItem) => <NavItem key={menuItem.id} item={menuItem} level={1} />);

  return (
    <Accordion disableGutters elevation={0} square sx={{ bgcolor: 'transparent' }}>
      <AccordionSummary 
        expandIcon={<ExpandMoreIcon />} 
        sx={{ 
          minHeight: 40,
          '& .MuiAccordionSummary-expandIconWrapper': {
            transform: 'rotate(270deg)',
          },
          '&.Mui-expanded .MuiAccordionSummary-expandIconWrapper': {
            transform: 'rotate(360deg)'
          }
        }}
      >
        {drawerOpen && (
          <>
            {item.icon && (
              <item.icon
                style={{
                  fontSize: 18,
                  marginRight: 8,
                }}
              />
            )}

            <Typography variant="overline" sx={{ color: 'black' }} fontWeight={700}>
              {item.title}
            </Typography>
          </>
        )}
      </AccordionSummary>

      <AccordionDetails sx={{ p: 0 }}>
        <List
          disablePadding
          sx={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 1
          }}
        >
          {children}
        </List>
      </AccordionDetails>
    </Accordion>
  );
}

NavGroup.propTypes = { item: PropTypes.object };

// import PropTypes from 'prop-types';
// import { useState } from 'react';
// import List from '@mui/material/List';
// import Accordion from '@mui/material/Accordion';
// import AccordionSummary from '@mui/material/AccordionSummary';
// import AccordionDetails from '@mui/material/AccordionDetails';
// import Typography from '@mui/material/Typography';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// import NavItem from './NavItem';
// import { useGetMenuMaster } from 'api/menu';

// export default function NavGroup({ item }) {
//   const { menuMaster } = useGetMenuMaster();
//   const drawerOpen = menuMaster.isDashboardDrawerOpened;

//   const [open, setOpen] = useState(false);

//   return (
//     <Accordion
//       expanded={open}
//       onChange={(event, isExpanded) => setOpen(isExpanded)}
//       disableGutters
//       elevation={0}
//       square
//       sx={{
//         bgcolor: 'transparent',
//         '&:before': { display: 'none' }
//       }}
//     >
//       {/* PARENT ROW */}
//       <AccordionSummary
//         expandIcon={<ExpandMoreIcon />}
//         sx={{
//           minHeight: 48,
//           px: 1,
//           borderRadius: 1,
//           color: 'black',

//           /* INVERT ARROW LOGIC */
//           '& .MuiAccordionSummary-expandIconWrapper': {
//             transform: open ? 'rotate(0deg)' : 'rotate(270deg)',
          
//           }
//         }}
//       >
//         {drawerOpen && (
//           <>
//             <item.icon style={{ fontSize: 18, marginRight: 12}} />
//             <Typography fontWeight={600}>
//               {item.title}
//             </Typography>
//           </>
//         )}
//       </AccordionSummary>

//       {/* CHILD ITEMS */}
//       <AccordionDetails sx={{ p: 0 }}>
//         <List disablePadding sx={{ pl: 4 }}>
//           {item.children.map((child) => (
//             <NavItem key={child.id} item={child} />
//           ))}
//         </List>
//       </AccordionDetails>
//     </Accordion>
//   );
// }

// NavGroup.propTypes = {
//   item: PropTypes.object
// };
