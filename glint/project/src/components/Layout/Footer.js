import React from "react";
import { Box, Typography, Button, Input } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";

const Footer = () => {
  return (
    <Box sx={{
         backgroundColor: "black",
         color: "white", 
         p: 5,
        
          }}>

      
    
      <Box sx={{
         display: "flex",
         flexWrap: "wrap", 
         gap: 5, justifyContent: "center"
         }}>
        
        
        <Box sx={{ 
             flex: 1, 
             minWidth: 300
             }}>
          <Typography variant="h5" sx={{
             color: "#39b54a",
             mb: 2, 
             fontWeight: "bold"
             }}>
            Glint.
          </Typography>
          <Typography sx={{ fontSize: "14px", lineHeight: 1.8, color: "white" }}>
            Glint is a modern, creative agency dedicated to transforming ideas into impactful digital experiences. We specialize in branding, design, and development, helping businesses stand out with a clean, minimal, and professional identity. At Glint, we believe that simplicity shines brightest — our work combines creativity, precision, and innovation to bring your vision to life. Whether it’s crafting stunning websites, designing memorable logos, or developing user-friendly interfaces, Glint ensures every detail glows with excellence.
          </Typography>
        </Box>

        <Box sx={{ 
             flex: 1,
             minWidth: 300
              }}>
          <Typography variant="h6" 
          sx={{ color: "white",
             mb: 2,
             fontWeight: "bold"
              }}>
            Get Notified
          </Typography>
          <Typography sx={{ 
             fontSize: "14px",
             lineHeight: 1.8, 
             color: "white", 
             mb: 2 
             }}>
            A notification is a formal announcement or a message sent to inform someone about something, such as an official notice, an alert on a device, or a reminder.
          </Typography>

         
          <Box sx={{ 
             display: "flex", 
             alignItems: "center", 
             gap: 1 
             }}>
            <MailOutlineIcon sx={{ color: "white" }} />
            <Input
              placeholder="Email Address"
              sx={{
                backgroundColor: "black",
                color: "white",
                px: 2,
                py: 1,
                borderRadius: 1,
                flex: 1,
              }}
            />
            <Button sx={{ 
                 backgroundColor: "#39b54a",
                 color: "white",
                  px: 3 }} 
                  variant="contained">
              SUBSCRIBE
            </Button>
          </Box>
        </Box>

      </Box>

      
      <Box sx={{ 
         mt: 5,
         textAlign: "center",
         fontSize: "12px", 
         color: "white"
          }}>
        &copy; Copyright Glint 2022 | Site Template by{" "}
        <a href="https://colorlib.com/" style={{ textDecoration: "none", color: "white", fontWeight:"bold" }}>
        <Box
         component="span"
         sx={{
           color: "white",
           transition: "color 0.3s",
           "&:hover": {
           color: "#39b54a", 
          
        },
      }}
    >
          Colorlib
          </Box>
        </a>
      </Box>

    </Box>
  );
};

export default Footer;
