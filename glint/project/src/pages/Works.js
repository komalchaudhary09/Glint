import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import Layout from "../components/Layout/Layout";
import camera from "../images/camera.jpeg";
import chair from "../images/chair.jpeg";
import car from "../images/car.jpeg";
import long from "../images/long.jpeg";
import guitar from "../images/guitar.jpeg";
import leaves from "../images/leaves.jpeg";
import "../styles/WorksStyle.css";
const images = [
  { src: camera, title: "SHUTTERBUG", category: "Branding" },
  { src: chair, title: "WOODEN  CARFT", category: "Web Design" },
  { src: car, title: "THE BEETLE", category: "Web Development" },
  { src: long, title: "GROWN GRASS", category: "Branding" },
  { src: guitar, title: "GUITARIST", category: "Web Design" },
  { src: leaves, title: "PALMERA", category: "Web Design" },
];

function Works() {
  const [selectedImage, setSelectedImage] = useState(null); 

  
  const handleImageClick = (src) => {
    setSelectedImage(prev => (prev === src ? null : src));
  };

  return (
    <Layout>
    
      {!selectedImage && (
        <Box
          sx={{
            backgroundColor: "#000",
            color: "white",
            textAlign: "center",
            height: { xs: "220px", sm: "250px" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography  className=' work 'variant="h7" sx={{ color: "#39b54a", letterSpacing: 2 }}>
            RECENT WORKS
          </Typography>
          <Typography className="love" variant="h4" sx={{ fontWeight: "bold", mt: 1 }}>
            We love what we do, check out
          <br></br>
            some of our latest works
          </Typography>
        </Box>
      )}

      
      {!selectedImage && (
        <Box className="over"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 1,
            justifyContent: "center",
            maxWidth: 600,
            mx: "auto",
            my: 4,
          }}
        >
          {images.map((img, index) => (
            <Box
              key={index}
              onClick={() => handleImageClick(img.src)}
              sx={{
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                "&:hover img": { transform: "scale(1.1)", transition: "all 0.5s ease" },
                "&:hover .overlay": { opacity: 1 },
              }}
            >
              <Box
                component="img"
                src={img.src}
                alt={img.title}
                sx={{
                  width: "100%",
                  height: 250,
                  objectFit: "cover",
                  borderRadius: "2px",
                  transition: "transform 0.5s ease",
                }}
              />
              <Box
                className="overlay"
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  backgroundColor: "rgba(0,0,0,0.6)",
                  opacity: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "white",
                  transition: "opacity 0.4s ease",
                }}
              >
                <Typography  variant="h6" sx={{ fontWeight: "bold" }}>
                  {img.title}
                </Typography>
                <Typography variant="caption" sx={{ color: "#ccc" }}>
                  {img.category}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {/* ===== Fullscreen Image View ===== */}
      {selectedImage && (
        <Box
          onClick={() => setSelectedImage(null)}
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.95)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
            cursor: "zoom-out",
          }}
        >
          <Box
            component="img"
            src={selectedImage}
            alt="Fullscreen"
            sx={{
              maxWidth: "90%",
              maxHeight: "90%",
              objectFit: "contain",
              borderRadius: "8px",
              transition: "transform 0.3s ease",
            }}
          />
        </Box>
      )}
    </Layout>
  );
}

export default Works;
