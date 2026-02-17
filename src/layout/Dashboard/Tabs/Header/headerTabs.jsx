import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  IconButton,
  Popover
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import BusinessIcon from '@mui/icons-material/Business';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import { useNavigate } from 'react-router-dom'; // import
// Redux
import { useDispatch, useSelector } from 'react-redux';
import { setShippingOption } from '../../../../store/shippingSlice';

const shippingOptions = [
  {
    type: 'Domestic',
    subtext: 'DELIYUDAAN Franchise',
    icon: <LocalShippingIcon sx={{ color: 'grey.600' }} />
  },
  {
    type: 'Cargo Surface',
    subtext: 'YEDESHWARI LOGIC 6761 B2B',
    icon: <BusinessIcon sx={{ color: 'teal' }} />
  }
  // {
  //     type: "Show Now",
  //     subtext: "cdfe7a-YEDESHWARILOGICPRIV",
  //     icon: <LocalMallIcon sx={{ color: "grey.600" }} />,
  // },
];

const ShippingDropdown = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // initialize navigation
  const selected = useSelector((state) => state.shipping.selectedOption) || shippingOptions[0]; // fallback default

  const [anchorEl, setAnchorEl] = useState(null);
  const [search, setSearch] = useState('');

  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => {
    setAnchorEl(null);
    setSearch('');
  };

  // const handleSelect = (option) => {
  //     dispatch(setShippingOption(option)); // 🔄 update redux state
  //     handleClose();
  // };
  const handleSelect = (option) => {
    dispatch(setShippingOption(option)); // 🔄 update redux state
    handleClose();
    navigate('dashboard/default'); // navigate to dashboard
  };

  const filteredOptions = shippingOptions.filter(
    (option) => option.type.toLowerCase().includes(search.toLowerCase()) || option.subtext.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      {/* Dropdown trigger */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          border: '1px solid #e0e0e0',
          borderRadius: 2,
          p: 1,
          cursor: 'pointer',
          width: 200
        }}
        onClick={handleClick}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
          {selected.icon}
          <Box sx={{ ml: 1, minWidth: 0 }}>
            <Typography variant="body2" fontWeight="bold">
              {selected.type}
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              noWrap
              sx={{
                display: 'block',
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '120px'
              }}
            >
              {selected.subtext}
            </Typography>
          </Box>
        </Box>
        <IconButton size="small">
          <ExpandMoreIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Popover dropdown */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left'
        }}
        PaperProps={{
          sx: { width: 250, borderRadius: 2, mt: 1, p: 1 }
        }}
      >
        {/* Search box */}
        <TextField
          fullWidth
          placeholder="Search…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />

        <Divider sx={{ mb: 1 }} />

        {/* Options */}
        <List>
          {filteredOptions.map((option, index) => (
            <ListItem button key={index} onClick={() => handleSelect(option)}>
              <ListItemIcon>{option.icon}</ListItemIcon>
              <ListItemText
                primary={
                  <Typography variant="subtitle1" fontWeight="bold">
                    {option.type}
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" color="text.secondary">
                    {option.subtext}
                  </Typography>
                }
              />
            </ListItem>
          ))}
        </List>
      </Popover>
    </Box>
  );
};

export default ShippingDropdown;

// import React, { useState } from 'react';
// import {
//   Box,
//   Typography,
//   TextField,
//   InputAdornment,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Divider,
//   IconButton,
//   Popover,
//   useMediaQuery
// } from '@mui/material';
// import { useTheme } from '@mui/material/styles';
// import SearchIcon from '@mui/icons-material/Search';
// import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// import BusinessIcon from '@mui/icons-material/Business';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import LocalMallIcon from '@mui/icons-material/LocalMall';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { setShippingOption } from '../../../../store/shippingSlice';

// const shippingOptions = [
//   {
//     type: 'Domestic',
//     subtext: 'DELIYUDAAN Franchise',
//     icon: <LocalShippingIcon sx={{ color: 'grey.600' }} />
//   },
//   {
//     type: 'Cargo Surface',
//     subtext: 'YEDESHWARI LOGIC 6761 B2B',
//     icon: <BusinessIcon sx={{ color: 'teal' }} />
//   }
// ];

// const ShippingDropdown = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const theme = useTheme();
//   const isXs = useMediaQuery(theme.breakpoints.down('sm')); // phones
//   const isSm = useMediaQuery(theme.breakpoints.between('sm', 'md')); // small tablets

//   const selected = useSelector((state) => state.shipping.selectedOption) || shippingOptions[0];

//   const [anchorEl, setAnchorEl] = useState(null);
//   const [search, setSearch] = useState('');
//   const open = Boolean(anchorEl);

//   const handleClick = (event) => setAnchorEl(event.currentTarget);
//   const handleClose = () => {
//     setAnchorEl(null);
//     setSearch('');
//   };

//   const handleSelect = (option) => {
//     dispatch(setShippingOption(option));
//     handleClose();
//     // navigate to dashboard; keep consistent route structure
//     navigate('/dashboard/default');
//   };

//   const filteredOptions = shippingOptions.filter(
//     (option) => option.type.toLowerCase().includes(search.toLowerCase()) || option.subtext.toLowerCase().includes(search.toLowerCase())
//   );

//   // Popover positioning: center on xs to make full-bleed feel nicer
//   const anchorOrigin = isXs ? { vertical: 'bottom', horizontal: 'center' } : { vertical: 'bottom', horizontal: 'left' };

//   const transformOrigin = isXs ? { vertical: 'top', horizontal: 'center' } : { vertical: 'top', horizontal: 'left' };

//   return (
//     <Box>
//       {/* Dropdown trigger */}
//       <Box
//         onClick={handleClick}
//         role="button"
//         aria-haspopup="true"
//         aria-expanded={open ? 'true' : 'false'}
//         tabIndex={0}
//         onKeyDown={(e) => {
//           if (e.key === 'Enter' || e.key === ' ') handleClick(e);
//         }}
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           border: '1px solid',
//           borderColor: 'divider',
//           borderRadius: 2,
//           p: { xs: 0.5, sm: 1 },
//           cursor: 'pointer',
//           width: { xs: '100%', sm: 220, md: 260 },
//           minWidth: { xs: 'auto', sm: 160 },
//           backgroundColor: 'background.paper',
//           '&:hover': { boxShadow: 1 }
//         }}
//       >
//         <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 0 }}>
//           {/* icon */}
//           <Box sx={{ display: 'flex', alignItems: 'center' }}>{selected.icon}</Box>

//           {/* text */}
//           <Box sx={{ ml: 1, minWidth: 0 }}>
//             <Typography variant="body2" fontWeight="bold" noWrap sx={{ fontSize: { xs: '0.85rem', sm: '0.95rem' } }}>
//               {selected.type}
//             </Typography>
//             <Typography
//               variant="caption"
//               color="text.secondary"
//               noWrap
//               sx={{
//                 display: 'block',
//                 lineHeight: 1.2,
//                 whiteSpace: 'nowrap',
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis',
//                 maxWidth: { xs: '110px', sm: '140px', md: '180px' },
//                 fontSize: { xs: '0.65rem', sm: '0.75rem' }
//               }}
//             >
//               {selected.subtext}
//             </Typography>
//           </Box>
//         </Box>

//         <IconButton size={isXs ? 'small' : 'medium'} aria-label="open shipping options">
//           <ExpandMoreIcon fontSize="small" />
//         </IconButton>
//       </Box>

//       {/* Popover dropdown */}
//       <Popover
//         open={open}
//         anchorEl={anchorEl}
//         onClose={handleClose}
//         anchorOrigin={anchorOrigin}
//         transformOrigin={transformOrigin}
//         PaperProps={{
//           sx: {
//             width: { xs: '100vw', sm: 360 },
//             maxWidth: '100vw',
//             borderRadius: 2,
//             mt: 1,
//             p: 1,
//             boxShadow: 3,
//             // on xs make it sit flush with viewport sides
//             left: { xs: 0 },
//             right: { xs: 0 }
//           }
//         }}
//       >
//         {/* Search box */}
//         <TextField
//           fullWidth
//           placeholder="Search shipping options…"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           variant="outlined"
//           size="small"
//           sx={{ mb: 1 }}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon fontSize={isXs ? 'small' : 'medium'} />
//               </InputAdornment>
//             )
//           }}
//         />

//         <Divider sx={{ mb: 1 }} />

//         {/* Options */}
//         <List dense disablePadding>
//           {filteredOptions.length === 0 ? (
//             <ListItem>
//               <ListItemText
//                 primary={
//                   <Typography variant="body2" color="text.secondary">
//                     No results
//                   </Typography>
//                 }
//               />
//             </ListItem>
//           ) : (
//             filteredOptions.map((option, index) => (
//               <ListItem
//                 button
//                 key={index}
//                 onClick={() => handleSelect(option)}
//                 sx={{
//                   py: { xs: 0.5, sm: 1 },
//                   px: { xs: 1, sm: 1.25 }
//                 }}
//               >
//                 <ListItemIcon sx={{ minWidth: 40 }}>{option.icon}</ListItemIcon>
//                 <ListItemText
//                   primary={
//                     <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: { xs: '0.9rem', sm: '0.95rem' } }}>
//                       {option.type}
//                     </Typography>
//                   }
//                   secondary={
//                     <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem' } }}>
//                       {option.subtext}
//                     </Typography>
//                   }
//                 />
//               </ListItem>
//             ))
//           )}
//         </List>
//       </Popover>
//     </Box>
//   );
// };

// export default ShippingDropdown;