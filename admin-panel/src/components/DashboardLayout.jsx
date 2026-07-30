import { useEffect, useState } from "react";
import { Box, useMediaQuery } from "@mui/material";
import Sidebar from "./common/Sidebar";
import Header from "./common/Header";

export default function DashboardLayout({ children }) {
  const isDesktop = useMediaQuery("(min-width:1024px)");
  const [open, setOpen] = useState(true);

  useEffect(() => {
    setOpen(isDesktop);
  }, [isDesktop]);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: "flex" ,height:"100vh", backgroundColor: "primary.main" }}>
      <Sidebar open={open} onClose={handleDrawerClose} />
      <Box component="main" sx={{ flexGrow: 1, width: isDesktop && open ? `calc(100% - 240px)` : "100%" }}>
        <Header open={open} onOpen={handleDrawerOpen} />
        <Box sx={{ p: 3, mt: "64px" }}>{children}</Box>
      </Box>
    </Box>
  );
}
