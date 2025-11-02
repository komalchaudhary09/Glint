import React from "react";
import Layout from "../components/Layout/Layout";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AppleIcon from "@mui/icons-material/Apple";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import BlurOnIcon from "@mui/icons-material/BlurOn";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import AssistantNavigationIcon from "@mui/icons-material/AssistantNavigation";
import { Typography, Avatar, Box, Divider } from "@mui/material";
import Harry from "../images/Harry.jpeg";
import Kalpana from "../images/Kalapana.jpeg";
import Lucy from "../images/lucy.jpeg";
import "../styles/ClintStyle.css";

function Clints() {
  const clientSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 1024, 
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768, 
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <Layout>
     
      <Box sx={{ backgroundColor: "#d8d8d8ff", py: 10 }}> 
     
        <Typography className="our"
          variant="h6"
          sx={{
            color: "#39b54a",
            fontWeight: "bold",
            textAlign: "center",
            mb: 2,
          }}
        >
          OUR CLIENTS
        </Typography>

        <Typography className="honore"
          variant="h4"
          sx={{
            fontWeight: "bold",
            textAlign: "center",
            mb: 8,
          }}
        >
          Glint has been honored to partner <br /> up with these clients
        </Typography>

       
        <Box  className="icon" sx={{ px: { xs: 1, sm: 5 }}}>
          <Slider {...clientSettings}>
            <Box sx={slideStyle}>
              <AppleIcon sx={iconStyle} />
            </Box>
            <Box sx={slideStyle}>
              <WhatshotIcon sx={iconStyle} />
            </Box>
            <Box sx={slideStyle}>
              <BlurOnIcon sx={iconStyle} />
            </Box>
            <Box sx={slideStyle}>
              <ViewInArIcon sx={iconStyle} />
            </Box>
            <Box sx={slideStyle}>
              <AssistantNavigationIcon sx={iconStyle} />
            </Box>
          </Slider>
        </Box>

     <br></br>
        <Divider sx={{
            width: { xs: "300px", sm: "800px" },
            mx: "auto",
            my: 2,
            }} />
        <SimpleSlider />
      </Box>
    </Layout>
  );
}


function SimpleSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  const reviews = [
    {
      text: "Glint is an amazing agency to work with! Their design and development team are incredibly talented.",
      name: "Kalpana Thakuri",
      position: "CEO, Microsoft ",
      photo: Kalpana,
    },
    {
      text: "Their creativity and attention to detail truly helped our brand grow. Highly recommended!",
      name: "Lucy Heartfiliya",
      position: "CEO, Google",
      photo: Lucy,
    },
    {
      text: "Highly professional and friendly team. They delivered everything on time and exceeded expectations.",
      name: "Harry Scarlet",
      position: "CEO, Apple",
      photo: Harry,
    },
  ];

  return (
    <Box  className= 'p' sx={{ px: { xs: 3, sm: 8 } }}>
      <Slider {...settings}>
        {reviews.map((review, index) => (
          <Box key={index} sx={feedbackCard}>
            <Typography sx={textSlide}>“{review.text}”</Typography>
            <Avatar
              src={review.photo}
              alt={review.name}
              sx={{ width: 70, height: 70, margin: "20px auto 10px auto" }}
            />
            <Typography sx={nameStyle}>{review.name}</Typography>
            <Typography sx={positionStyle}>{review.position}</Typography>
          </Box>
        ))}
      </Slider>
    </Box>
  );
}


const slideStyle = {
  background: "#d8d8d8ff", 
  color: "gray",
  height: "200px",
  margin: "0 15px",
  textAlign: "center",
  borderRadius: "10px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const iconStyle = {
  fontSize: "70px",
  color: "#525352ff",
};

const feedbackCard = {
  background: "#d8d8d8ff", 
  borderRadius: "15px",
  padding: "30px 40px",
  minHeight: "280px",
  textAlign: "center",
};

const textSlide = {
  fontSize: "18px",
  color: "#333",
  fontStyle: "italic",
  lineHeight: "1.6",
};

const nameStyle = {
  fontWeight: "bold",
  fontSize: "18px",
  marginTop: "5px",
  color: "#1A1A19",
};

const positionStyle = {
  fontSize: "14px",
  color: "#gray"
};

export default Clints;
