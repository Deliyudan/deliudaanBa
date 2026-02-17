
// import { UserAddOutlined, TeamOutlined, ShopOutlined } from '@ant-design/icons';

// const UserCreate = {
//   id: 'user-create',
//   title: 'User Create',
//   type: 'group',       // 👈 IMPORTANT — YOUR SIDEBAR LOVES THIS
//   icon: UserAddOutlined,
//   children: [
//     {
//       id: 'retailer',
//       title: 'Retailer',
//       type: 'item',
//       url: '/user/retailer',
//       icon: ShopOutlined
//     },
//     {
//       id: 'distributor',
//       title: 'Distributor',
//       type: 'item',
//       url: '/user/distributor',
//       icon: TeamOutlined
//     }
//   ]
// };

// export default UserCreate;



import { UserAddOutlined, TeamOutlined, ShopOutlined } from "@ant-design/icons";

// Read login data from localStorage
const saved = localStorage.getItem("loginData");

let roles = [];
if (saved) {
  const payload = JSON.parse(saved);
  roles = payload?.roleCreateNumber || [];
}

const children = [];

// Retailer (user)
const retailer = roles.find(r => r.role === "user");
if (retailer && retailer.number > 0) {
  children.push(
    {
      id: "retailer",
      title: "Retailer",
      type: "item",
      url: "/retailers",
      icon: ShopOutlined,
      exact: true
    },
    {
      id: "retailer-commission",
      title: "Commission List",
      type: "item",
      url: "/retailers/retailercommissionlist",
      icon: ShopOutlined
    }
  );
}

// Distributor
const distributor = roles.find(r => r.role === "distributor");
if (distributor && distributor.number > 0) {
  children.push(
    {
      id: "distributor",
      title: "Distributor",
      type: "item",
      url: "/distributor",
      icon: TeamOutlined,
       exact: true
    },
    {
      id: "distributor-commission",
      title: "Commission List",
      type: "item",
      url: "/distributor/distributorcommissionlist",
      icon: ShopOutlined
    }
  );
}

// Only show UserCreate group if there are children
const UserCreate = {
  id: "user-create",
  title: "User Create",
  type: "group",
  icon: UserAddOutlined,
  children // if empty, nothing will display in sidebar
};

export default UserCreate;