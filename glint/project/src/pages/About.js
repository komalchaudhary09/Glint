import React, { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";
import { Box, Divider, Typography } from "@mui/material";
import "../styles/AboutStyle.css";

const counters = [
  { number: 127, label: "Awards Received" },
  { number: 1505, label: "Cups of Coffee" },
  { number: 109, label: "Project Completed" },
  { number: 102, label: "Happy Client" },
];

const About = () => {
  const [counts, setCounts] = useState(counters.map(() => 0));

  useEffect(() => {
    const duration = 2000;
    const frameRate = 30;
    const totalFrames = Math.round(duration / (1000 / frameRate));

    const intervals = counters.map((item, index) => {
      let frame = 0;
      const increment = item.number / totalFrames;

      const interval = setInterval(() => {
        frame++;
        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = Math.min(item.number, Math.floor(increment * frame));
          return updated;
        });
        if (frame >= totalFrames) clearInterval(interval);
      }, 1000 / frameRate);
      return interval;
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <Layout>
      <Box sx={{ backgroundColor: "#39b54a", textAlign: "center", p: { xs: 3, sm: 5 } }}>
        <Typography className="p"
          sx={{
            mt: { xs: 4, sm: 6 },
            fontWeight: "bold",
            fontSize: { xs: "1rem", sm: "1.2rem" },
          }}
        >
          HELLO THERE
        </Typography>

        <Typography
          className="glint"
          variant="h4"
          sx={{
            color: "white",
            textAlign: "center",
            fontWeight: "bold",
            mt: 1,
            fontSize: { xs: "1.5rem", sm: "2.5rem" },
          }}
        >
          We Are Glint
        </Typography>

        <Divider
          sx={{

            width: { xs: "200px", sm: "300px" },
            mx: "auto",
            my: 2,
          }}
        />

        <Typography
          className="p"
          variant="body1"
          sx={{
            textAlign: "center",
            color: "black",
            maxWidth: { xs: 300, sm: 800 },
            mx: "auto",
            fontFamily: "inherit",
            fontSize: { xs: "0.9rem", sm: "1rem" },
          }}
        >
          Glint is a creative digital agency dedicated to crafting bold, meaningful,
          and visually captivating experiences. We are a team of passionate designers,
          developers, and strategists whvvvvvo believe that every brand deserves to shine —
          to glint — in a crowded digital world. At Glint, we transform ideas into
          powerful stories that connect with people. From branding and design to
          digital marketing and web development, our work blends creativity,
          technology, and strategy to deliver lasting impact.
        </Typography>

       
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "center",
            alignItems: { xs: "center", sm: "flex-end" },
            gap: { xs: 4, sm: 6 },
            mt: 8,
          }}
        >
          {counters.map((item, index) => (
            <Box
              key={index}
              sx={{
                textAlign: "center",
                borderRight: { xs: "none", sm: index !== counters.length - 1 ? "2px solid white" : "none" },
                pr: { xs: 0, sm: index !== counters.length - 1 ? 5 : 0 },
                mr: { xs: 0, sm: index !== counters.length - 1 ? 5 : 0 },
                borderBottom: { xs: "2px solid white", sm: "none" }, 
                pb: { xs: 2, sm: 0 },
                width: { xs: "80%", sm: "auto" },
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                  color: "white",
                  mb: 1,
                  transition: "all 0.3s ease",
                  fontSize: { xs: "1.5rem", sm: "2rem" },
                }}
              >
                {counts[index].toLocaleString()}
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "black", fontSize: { xs: "0.9rem", sm: "1rem" } }}
              >
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Layout>
  );
};

export default About;
