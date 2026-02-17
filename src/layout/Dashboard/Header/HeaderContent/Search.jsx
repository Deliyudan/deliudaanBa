// // material-ui
// import { Box, Select, OutlinedInput, InputAdornment, FormControl, MenuItem } from '@mui/material';
// // icons
// import { useSelector } from "react-redux";
// import SearchOutlined from "@ant-design/icons/SearchOutlined";
// import LocalShippingIcon from "@mui/icons-material/LocalShipping"; // AWB
// import Inventory2Icon from "@mui/icons-material/Inventory2"; // Order ID
// import ReceiptIcon from "@mui/icons-material/Receipt"; // LRN
// import { useState } from "react";
// // assets
// // ==============================|| HEADER CONTENT - SEARCH ||============================== //

// export default function Search() {
//   const [searchType, setSearchType] = useState("AWB");
//   const selectedOption = useSelector((state) => state.shipping.selectedOption);

//   return (
//     <Box sx={{ width: '100%', ml: { xs: 0, md: 1 } }}>
//       <FormControl sx={{ width: { xs: '100%', md: 400 } }}>
//         <OutlinedInput
//           size="small"
//           id="header-search"
//           startAdornment={
//             <InputAdornment position="start" sx={{ mr: 0.5  }}>
//               {/* Dropdown inside adornment */}
//               <Select
//                 value={searchType}
//                 onChange={(e) => setSearchType(e.target.value)}
//                 variant="standard"
//                 disableUnderline
//                 sx={{
//                   '& .MuiSelect-select': {
//                     padding: '2px 8px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: 1
//                   },

//                   fontSize: { xs: '8px', sm: '0.875rem' }
//                 }}
//               >
//                 <MenuItem value="AWB" >
//                   <LocalShippingIcon fontSize="small" /> AWB
//                 </MenuItem>
//                 <MenuItem value="OrderID">
//                   <Inventory2Icon fontSize="small" /> Order ID
//                 </MenuItem>
//                 {selectedOption?.type === 'Cargo Surface' && (
//                   <MenuItem value="LRN">
//                     <ReceiptIcon fontSize="small" /> LRN
//                   </MenuItem>
//                 )}
//               </Select>
//             </InputAdornment>
//           }
//           endAdornment={
//             <InputAdornment position="end">
//               <SearchOutlined />
//             </InputAdornment>
//           }
//           placeholder={`Search multiple ${searchType === 'AWB' ? 'AWBs' : searchType === 'OrderID' ? 'Order IDs' : 'LRNs'}`}
//         />
//       </FormControl>
//     </Box>
//   );
// }

import { Box, Select, OutlinedInput, InputAdornment, FormControl, MenuItem, IconButton } from '@mui/material';
import { useSelector } from 'react-redux';
import SearchOutlined from '@ant-design/icons/SearchOutlined';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import ReceiptIcon from '@mui/icons-material/Receipt';
import { useState } from 'react';

export default function Search() {
  const [searchType, setSearchType] = useState('AWB');
  const selectedOption = useSelector((state) => state.shipping.selectedOption);

  const OPTIONS = [
    { value: 'AWB', label: 'AWB', Icon: LocalShippingIcon },
    { value: 'OrderID', label: 'Order ID', Icon: Inventory2Icon }
  ];
  if (selectedOption?.type === 'Cargo Surface') {
    OPTIONS.push({ value: 'LRN', label: 'LRN', Icon: ReceiptIcon });
  }

  return (
    <Box sx={{ width: '100%', ml: { xs: 0, md: 1 } }}>
      <FormControl sx={{ width: { xs: '100%', md: 400 } }}>
        <OutlinedInput
          fullWidth
          size="small"
          id="header-search"
          aria-label="search"
          startAdornment={
            <InputAdornment position="start" sx={{ mr: 0.5, alignItems: 'center', display: 'flex' }}>
              <Select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                variant="standard"
                disableUnderline
                renderValue={(val) => {
                  const opt = OPTIONS.find((o) => o.value === val);
                  const Icon = opt?.Icon ?? LocalShippingIcon;
                  return (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      {/* DON'T pass an object to fontSize — use sx for responsive size */}
                      <Icon sx={{ fontSize: { xs: 16, sm: 18 } }} />
                      <Box
                        component="span"
                        sx={{
                          fontSize: { xs: '0.65rem', sm: '0.875rem' },
                          lineHeight: 1,
                          display: { xs: 'none', sm: 'inline' } // hide label on very small screens
                        }}
                      >
                        {opt?.label}
                      </Box>
                    </Box>
                  );
                }}
                sx={{
                  minWidth: { xs: 56, sm: 110 },
                  '& .MuiSelect-select': {
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    padding: { xs: '2px 6px', sm: '4px 8px' }
                  }
                }}
              >
                {OPTIONS.map(({ value, label, Icon }) => (
                  <MenuItem key={value} value={value} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Icon sx={{ fontSize: 18 }} />
                    <Box component="span" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                      {label}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </InputAdornment>
          }
          endAdornment={
            <InputAdornment position="end" sx={{ pr: 0 }}>
              <IconButton
                edge="end"
                aria-label="perform search"
                sx={{
                  p: { xs: 0.5, sm: 0.75 },
                  // this targets the Ant Design icon inside the IconButton
                  '& .anticon': { fontSize: { xs: 14, sm: 18 } }
                }}
                // onClick={} // wire up handler
              >
                {/* AntD icon can be styled by the parent sx '.anticon' rule above */}
                <SearchOutlined />
              </IconButton>
            </InputAdornment>
          }
          placeholder={
            searchType === 'AWB' ? 'Search multiple AWBs' : searchType === 'OrderID' ? 'Search multiple Order IDs' : 'Search multiple LRNs'
          }
          sx={{
            fontSize: { xs: '0.8rem', sm: '0.95rem' },
            '& .MuiOutlinedInput-input': {
              py: { xs: 0.6, sm: 0.75 },
              px: { xs: 1, sm: 1.5 }
            }
          }}
        />
      </FormControl>
    </Box>
  );
}