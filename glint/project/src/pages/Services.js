import React from 'react';
import Layout from '../components/Layout/Layout';
import { Box, Divider, Typography } from '@mui/material';
import FormatPaintIcon from '@mui/icons-material/FormatPaint';
import CropFreeIcon from '@mui/icons-material/CropFree';
import CampaignIcon from '@mui/icons-material/Campaign';
import PublicIcon from '@mui/icons-material/Public';
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import "../styles/ServicesStyle.css";

const Services = () => {
  return (
    <Layout>
      <Typography className='what'
        sx={{
          textAlign: 'center',
          color: '#39b54a',
          mt: { xs: 4, sm: 6 },
          fontWeight: 'bold',
        }}
      >
        WHAT WE DO
      </Typography>

      <Typography className='we'
         variant="h4"
         sx={{ fontWeight: 'bold',
         textAlign: 'center' }}
      >
        We've got everything you need <br />
        to launch and grow your  business
      </Typography>

      <br />
      <br />
      <Divider sx={{
            width: { xs: "200px", sm: "400px" },
            mx: "auto",
            my: 2,
            }} />
      <br />
      <br />

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 6,
          mt: 4,
        }}
      >
        
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 2,
            flexBasis: { xs: '100%', sm: '45%' },
            textAlign: 'left',
          }}
        >
          <FormatPaintIcon className='icon'
             sx={{ color: '#39b54a', 
              fontSize: { xs: '1.5rem', sm: '3rem' } 
             }}
          />
          <Box>
            <Typography className='brand'
               sx={{ fontWeight: 'bold', 
               fontSize: { xs: '1rem', sm: '1.2rem' } 
               }}
            >
              Brand Identity
            </Typography>
            <Typography className='p' 
               sx={{ color: 'gray', mt: 1 }}>
                 The process of recognizing and distinguishing different branches
                 within an organization, system, or structure. In the context of
                 businesses or educational institutions, each branch represents a
                 separate unit or division that operates under the main
                 organization but may serve a specific purpose, location, or
                 function.
            </Typography>
          </Box>
        </Box>

    
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 2,
            flexBasis: { xs: '100%', sm: '45%' },
            textAlign: 'left',
          }}
        >
          <CropFreeIcon 
             className='icon'
             sx={{ color: '#39b54a',
             fontSize: { xs: '1.5rem', sm: '3rem' }
             }}
          />
          <Box>
            <Typography 
             className='illustration'
             sx={{ fontWeight: 'bold', 
             fontSize: { xs: '1rem', sm: '1.2rem' }
             }}
            >
              Illustration
            </Typography>
            <Typography  
               className='p'
               sx={{ color: 'gray', mt: 1 }}
               >
                  A visualization made by an artist to explain information. This can
                 be a drawing, a photograph, or even a collage, as long as it retains
                 its purpose to visually represent facts and details.
            </Typography>
          </Box>
        </Box>

       
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 2,
            flexBasis: { xs: '100%', sm: '45%' },
            textAlign: 'left',
          }}
        >
          <CampaignIcon className='icon'
             sx={{ color: '#39b54a', 
             fontSize: { xs: '1.5rem',
             sm: '3rem' } }}
          />
          <Box>
            <Typography className='marketing'
              sx={{ fontWeight: 'bold',
              fontSize: { xs: '1rem', sm: '1.2rem' } }}
            >
              Marketing
            </Typography>
            <Typography 
               className='p' 
               sx={{ color: 'gray', mt: 1 }}>
                 Marketing involves promoting and selling products or services
                 through advertising, branding, and digital platforms to connect
                 businesses with their customers effectively.
            </Typography>
          </Box>
        </Box>

       
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 2,
            flexBasis: { xs: '100%', sm: '45%' },
            textAlign: 'left',
          }}
        >
          <PublicIcon className='icon'
             sx={{ color: '#39b54a',
             fontSize: { xs: '1.5rem', sm: '3rem' } }}
          />
          <Box>
             <Typography className='web'
                sx={{ fontWeight: 'bold',
                fontSize: { xs: '1rem', sm: '1.2rem' } }}
            >
              Web Design
            </Typography>
            <Typography 
               className='p' sx={{ color: 'gray', mt: 1 }}>
                 Web design focuses on creating visually appealing and user-friendly
                 websites that enhance online presence and improve user experience
                 through layout, color, and structure.
            </Typography>
          </Box>
        </Box>

        
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 2,
            flexBasis: { xs: '100%', sm: '45%' },
            textAlign: 'left',
          }}
        >
          <ViewInArIcon 
           className='icon'
            sx={{ color: '#39b54a',
            fontSize: { xs: '1.5rem', sm: '3rem' } }}
          />
          <Box>
            <Typography 
             className='pack'
              sx={{ fontWeight: 'bold', 
              fontSize: { xs: '1rem',
              sm: '1.2rem' } }}
            >
              Packaging Design
            </Typography>
            <Typography 
               className='p'
               sx={{ color: 'gray', mt: 1 }}>
                 a process of building a container or box suitable for a product for transport and storage. Different methods that can be used in packaging are wrapping, cushioning, weatherproofing and sealing.
            </Typography>
          </Box>
        </Box>

        
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 2,
            flexBasis: { xs: '100%', sm: '45%' },
            textAlign: 'left',
          }}
        >
          <WorkOutlineIcon
              className='icon'
              sx={{ color: '#39b54a',
              fontSize: { xs: '1.5rem', sm: '3rem' } }}
          />
          <Box>
            <Typography
                className='web'
                sx={{ fontWeight: 'bold',
                fontSize: { xs: '1rem', sm: '1.2rem' } }}
            >
              Web Development
            </Typography>
            <Typography 
               className='p'
               sx={{ color: 'gray', mt: 1 }}>
                 the process of building and maintaining websites and web applications. It involves a wide range of tasks, including web design, front-end (client-side) and back-end (server-side) .
            </Typography>
          </Box>
        </Box>
      </Box>
    </Layout>
  );
};

export default Services;
