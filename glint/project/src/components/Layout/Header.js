import React, { useState } from "react";
import { AppBar, Box, Divider, Drawer, IconButton, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import "../../styles/HeaderStyle.css";
import MenuIcon from "@mui/icons-material/Menu";

const Header = () => {
  const [mobileOpen,
     setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };
  const drawer = (  
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
         <Typography 
         variant="h6" 
         component="div" 
         sx={{ flexGrow: 1, my: 2 }}
         >
              Glint
         </Typography>
      <Divider/>
      <ul className="mobile-menu">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/About">About</Link></li>
        <li><Link to="/Services">Services</Link></li>
        <li><Link to="/Works">Works</Link></li>
        <li><Link to="/Clients">Clients</Link></li>
        <li><Link to="/Contact">Contact</Link></li>
      </ul>
    </Box>
  );

  return (
    <Box>
      <AppBar component="nav" sx={{ bgcolor: "black" }}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            sx={{ mr: 2, display: { sm: "none" } }}
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" 
          component="div" 
          sx={{ flexGrow: 1 }}>
            Glint
          </Typography>

          
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <ul className="navigation-bar">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/About">About</Link></li>
              <li><Link to="/Services">Services</Link></li>
              <li><Link to="/Works">Works</Link></li>
              <li><Link to="/Clients">Clients</Link></li>
              <li><Link to="/Contact">Contact</Link></li>
            </ul>
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: 240,
              bgcolor: "black",
              color: "white",
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
      <Toolbar />
    </Box>
  );
};

export default Header;
