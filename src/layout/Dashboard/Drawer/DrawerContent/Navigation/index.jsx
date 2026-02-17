// import { useSelector } from "react-redux";
// import Box from "@mui/material/Box";
// import NavGroup from "./NavGroup";
// import NavItem from "./NavItem";
// import menuItemsDomestic from "../../../../../menu-items/DomesticMenuItems/index";
// import menuItemsB2B from "../../../../../menu-items/B2BMenuItems/index"
// import menuItemsShopNow from "../../../../../menu-items/ShopNowMenuItems/index";

// export default function Navigation() {
//   const selectedOption = useSelector((state) => state.shipping.selectedOption);

//   // const role = useSelector((state) => state.role.selectedOption)
//   // Default menu
//   let itemsToRender = menuItemsDomestic.items;

//   // If B2B selected → use B2B menu
//   if (selectedOption?.type === "Cargo Surface") {
//     itemsToRender = menuItemsB2B.items;
//   }
//   // If Shop Now selected → use Shop Now menu
//   if (selectedOption?.type === "Show Now") {
//     itemsToRender = menuItemsShopNow.items
//   }

//   const navGroups = itemsToRender.map((item) =>
//     item.children && item.children.length > 0 ? (
//       <NavGroup key={item.id} item={item} level={0} />
//     ) : (
//       <NavItem key={item.id} item={item} level={0} />
//     )
//   );

//   return <Box sx={{ display: 'flex', justifyContent: 'flex-start', flexDirection:'column', alignItems: 'flex-start', pt: 2 }}>{navGroups}</Box>;
// }


import { useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import NavGroup from './NavGroup';
import NavItem from './NavItem';

import menuItemsDomestic from '../../../../../menu-items/DomesticMenuItems';
import menuItemsB2B from '../../../../../menu-items/B2BMenuItems';
import menuItemsShopNow from '../../../../../menu-items/ShopNowMenuItems';

export default function Navigation() {
  const selectedOption = useSelector((state) => state.shipping.selectedOption);

  let items = menuItemsDomestic.items;

  if (selectedOption?.type === 'Cargo Surface') items = menuItemsB2B.items;
  if (selectedOption?.type === 'Show Now') items = menuItemsShopNow.items;

  return (
    <Box sx={{ px: 1.5, pt: 1, mt:2 }}>
      {items.map((item) => (item.children ? <NavGroup key={item.id} item={item} /> : <NavItem key={item.id} item={item} level={0} />))}
    </Box>
  );
}
