import React from "react";
import Layout from "../components/Layout/Layout";
import { Box, Typography, Button, Divider,InputBase, Link,} from "@mui/material";
import { Facebook, Twitter, Instagram, GitHub } from "@mui/icons-material";
import background from "../images/background.jpeg";
import "../styles/ContactStyle.css";

function Contact() {
  return (
    <Layout>
      <Box
        sx={{
          backgroundImage: `url(${background})`,
          
        }}
      >
       
        <Typography className="contact"
          variant="h6"
          sx={{ color: "#39b54a", textAlign: "center", mb: 1 }}
        >
          CONTACT US
        </Typography>
        <Typography className="p"
          variant="h4"
          sx={{color:"white", textAlign: "center", fontWeight: "bold", mb: 6 }}
        >
          Reach out for a new project or just <br /> say hello
        </Typography>

         <Box className="box"
           sx={{
           display: "flex",
           flexDirection: { xs: "column", md: "row" },
           backgroundColor: "rgba(0, 0, 0, 0.2)", 
           maxWidth: "1200px",
           mx: "auto",
           borderRadius: "15px",
           p: { xs: 4, md: 8 },
           gap: { xs: 5, md: 8 },
           boxShadow: "0 0 40px rgba(0, 0, 0, 0.4)", 
           backdropFilter: "blur(15px)", 
           }}
        >

         
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h6"
              sx={{ mb: 3, fontWeight: "bold", letterSpacing: 1 }}
            >
              SEND US A MESSAGE
            </Typography>

            <Box
              component="form"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
              }}
            >
              {["Your Name", "Your Email", "Subject", "Your Message"].map(
                (label, index) => (
                  <InputBase
                    key={index}
                    placeholder={label}
                    sx={{
                      borderBottom: "1px solid #555",
                      color: "white",
                      pb: label === "Your Message" ? 8 : 1,
                      fontSize: "0.95rem",
                      "&:focus-within": {
                        borderBottom: "2px solid #39b54a",
                      },
                    }}
                  />
                )
              )}

              <Button
                variant="contained"
                fullWidth
                sx={{
                  mt: 2,
                  backgroundColor: "#39b54a",
                  color: "white",
                  fontWeight: "bold",
                  letterSpacing: 1,
                  py: 1.2,
                  "&:hover": { backgroundColor: "#2e9e42" },
                }}
              >
                SUBMIT
              </Button>
            </Box>
          </Box>

         
          <Divider
            orientation="vertical"
            flexItem
            sx={{
              display: { xs: "none", md: "block" },
              backgroundColor: "#333",
              mx: 2,
            }}
          />

          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h6"
              sx={{ mb: 3, fontWeight: "bold", letterSpacing: 1 }}
            >
              CONTACT INFO
            </Typography>

            <Box sx={{ mb: 4 }}>
              <Typography
                variant="subtitle1"
                sx={{ color: "#39b54a", fontWeight: "bold" }}
              >
                Where to Find Us
              </Typography>
              <Typography variant="body2" sx={{ color: "#ccc" }}>
                1600 Amphitheatre Parkway <br />
                Mountain View, CA 94043 US
              </Typography>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography
                variant="subtitle1"
                sx={{ color: "#39b54a", fontWeight: "bold" }}
              >
                Email Us At
              </Typography>
              <Typography variant="body2" sx={{ color: "#ccc" }}>
                contact@glintsite.com <br />
                info@glintsite.com
              </Typography>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography
                variant="subtitle1"
                sx={{ color: "#39b54a", fontWeight: "bold" }}
              >
                Call Us At
              </Typography>
              <Typography variant="body2" sx={{ color: "#ccc" }}>
                Phone: (+63) 555 1212 <br />
                Mobile: (+63) 555 0100 <br />
                Fax: (+63) 555 0101
              </Typography>
            </Box>

            {/* Social Icons */}
            <Box sx={{ display: "flex", gap: 2 }}>
              <Link href="https://www.facebook.com/" color="#ffffffff">
                <Facebook />
              </Link>
              <Link href="https://x.com/?lang=en" color="#ffffffff">
                <Twitter />
              </Link>
              <Link href="https://www.instagram.com/" color="#ffffffff">
                <Instagram />
              </Link>
              <Link href="https://github.com/komalchaudhary09" color="#ffffffff">
                <GitHub />
              </Link>
            </Box>
          </Box>
        </Box>
      </Box>
    </Layout>
  );
}

export default Contact;
