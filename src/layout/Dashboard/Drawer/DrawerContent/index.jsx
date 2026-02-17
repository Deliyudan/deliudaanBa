// // project imports

// import Navigation from './Navigation';
// import SimpleBar from 'components/third-party/SimpleBar';
// import { useGetMenuMaster } from 'api/menu';
// import { over } from 'lodash-es';

// // ==============================|| DRAWER CONTENT ||============================== //

// export default function DrawerContent() {
//   const { menuMaster } = useGetMenuMaster();
//   const drawerOpen = menuMaster.isDashboardDrawerOpened;

//   return (
//     <>
//       <SimpleBar sx={{ '& .simplebar-content': {  display: 'flex', flexDirection: 'column' , overflow: 'hidden' }}}>
//         <Navigation />
//         {drawerOpen}
//       </SimpleBar>
//     </>
//   );
// }



import Navigation from './Navigation';
import SimpleBar from 'components/third-party/SimpleBar';

export default function DrawerContent() {
  return (
    <SimpleBar sx={{ '& .simplebar-content': { display: 'flex', flexDirection: 'column' } }}>
      <Navigation />
    </SimpleBar>
  );
}
