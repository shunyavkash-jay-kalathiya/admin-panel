import { Fragment, useState } from "react";
import {
  Collapse,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  useMediaQuery,
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";

import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";
import ElectricalServicesSharp from "@mui/icons-material/ElectricalServicesSharp";
import AddBusinessSharpIcon from "@mui/icons-material/AddBusinessSharp";
import LocalShippingSharpIcon from "@mui/icons-material/LocalShippingSharp";
import PeopleAltSharpIcon from "@mui/icons-material/PeopleAltSharp";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import PersonPinCircleSharpIcon from "@mui/icons-material/PersonPinCircleSharp";
import SupportAgentSharpIcon from "@mui/icons-material/SupportAgentSharp";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

const drawerWidth = 240;

const menuItems = [
  {
    text: "Dashboard",
    icon: <DashboardIcon />,
  },
  {
    text: "Services",
    icon: <ElectricalServicesSharp />,
    children: [
      { text: "Provider services" },
      { text: "Customers" },
      { text: "Providers" },
    ],
  },
  {
    text: "Users",
    icon: <PeopleAltSharpIcon />,
  },
  {
    text: "Delivery methods",
    icon: <LocalShippingSharpIcon />,
  },
  {
    text: "Provider businesses",
    icon: <AddBusinessSharpIcon />,
  },
  {
    text: "Addresses",
    icon: <PersonPinCircleSharpIcon />,
  },
  {
    text: "Support",
    icon: <SupportAgentSharpIcon />,
    children: [
      { text: "All Users" },
      { text: "Customers" },
      { text: "Providers" },
    ],
  },
  {
    text: "Settings",
    icon: <SettingsIcon />,
  },
];

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

export default function Sidebar({ open, onClose }) {
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:1023.99px)");
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const handleSubmenuToggle = (text) => {
    setOpenSubmenu((prev) => (prev === text ? null : text));
  };

  return (
    <Drawer
      variant={isMobile ? "temporary" : "persistent"}
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        width: open ? drawerWidth : 0,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "primary.main",
          color: "#fff",

          "& .MuiListItemIcon-root": {
            color: "#fff",
            minWidth: 42,
          },
        },
      }}
    >
      <DrawerHeader>
        <IconButton
          onClick={onClose}
          sx={{ color: "#fff" }}
        >
          {theme.direction === "ltr" ? (
            <ChevronLeftIcon />
          ) : (
            <ChevronRightIcon />
          )}
        </IconButton>
      </DrawerHeader>

      <List>
        {menuItems.map((item, index) => (
          <Fragment key={`${item.text}-${index}`}>
            <ListItem disablePadding>
              <ListItemButton
                onClick={
                  item.children
                    ? () => handleSubmenuToggle(item.text)
                    : undefined
                }
                sx={{
                  color: "#fff",

                  "&:hover": {
                    backgroundColor: "secondary.dark",
                  },
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>

                <ListItemText primary={item.text} />

                {item.children &&
                  (openSubmenu === item.text ? (
                    <ExpandLess />
                  ) : (
                    <ExpandMore />
                  ))}
              </ListItemButton>
            </ListItem>

            {item.children && (
              <Collapse
                in={openSubmenu === item.text}
                timeout="auto"
                unmountOnExit
              >
                <List component="div" disablePadding>
                  {item.children.map((child) => (
                    <ListItemButton
                      key={child.text}
                      sx={{
                        pl: 8,
                        color: "#fff",
                        "&:hover": {
                          backgroundColor: "secondary.dark",
                        },
                      }}
                    >
                      <ListItemText primary={child.text} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </Fragment>
        ))}
      </List>
    </Drawer>
  );
}