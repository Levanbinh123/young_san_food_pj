import * as React from "react";
import Drawer from "@mui/material/Drawer";
import Divider from "@mui/material/Divider";

import { useMediaQuery } from "@mui/material";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import LogoutIcon from "@mui/icons-material/Logout";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { Dashboard } from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";
import PersonIcon from "@mui/icons-material/Person";
import ShopTwoIcon from "@mui/icons-material/ShopTwo";
import { logout } from "../State/Authentication/Action";
import EventIcon from "@mui/icons-material/Event";
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import CategoryIcon from '@mui/icons-material/Category';
import FastfoodIcon from '@mui/icons-material/Fastfood';

const menu = [
  { title: "Trang chủ", icon: <Dashboard />, path: "/" },
  { title: "Đơn hàng", icon: <ShoppingBagIcon />, path: "/orders" },
  { title: "Thực đơn", icon: <ShopTwoIcon />, path: "/menu" },
  { title: "Thể loại đồ uống", icon: <CategoryIcon />, path: "/category" },
  { title: "Nguyên liệu", icon: <FastfoodIcon />, path: "/ingredients" },
  { title: "Sự kiện", icon: <EventIcon />, path: "/event" },
  { title: "Chi tiết", icon: <AdminPanelSettingsIcon />, path: "/details" },
  { title: "Đăng xuất", icon: <LogoutIcon />, path: "/" },
  
];
export default function AdminSidebar({ handleClose, open }) {
  const isSmallScreen = useMediaQuery("(max-width:1080px)");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {restaurant}=useSelector(store=>store);


  const handleNavigate = (item) => {
    navigate(`/admin/restaurant${item.path}`);
    if (item.title === "Đăng xuất") {
      navigate("/");
      dispatch(logout());
    } else if (item.title === "Restaurants") {
      navigate("/admin");
    }
    handleClose()
  };

  return (
    <div className=" ">
      <React.Fragment>
        <Drawer
            anchor="left"
            open={open}
            onClose={handleClose}
            variant={isSmallScreen ? "temporary" : "permanent"}
            ModalProps={{
              keepMounted: true,
              sx: { zIndex: 1000 }   // thấp hơn navbar
            }}
            PaperProps={{
              sx: { zIndex: 1000,
              paddingTop:"80px",

              }
            }}
        >
          <div className="w-[70vw] lg:w-[20vw] group h-[100vh] flex flex-col justify-center text-xl space-y-[1.65rem]">
            
            {menu.map((item, i) => (
              <>
                <div
                  onClick={() => handleNavigate(item)}
                  className="px-0 flex items-center space-x-5 cursor-pointer"
                >
                  {item.icon}
                  <span>{item.title}</span>
                </div>
               {i!==menu.length-1 && <Divider />}
              </>
            ))}
          </div>

        </Drawer>
      </React.Fragment>
    </div>
  );
}
