import React from 'react'
import Layout from '../components/Layout/Layout'
import { Link } from 'react-router-dom'
import Banner from "../images/banner.jpeg"
import "../styles/HomeStyle.css"
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import SportsBasketballIcon from '@mui/icons-material/SportsBasketball';

const Home = () => {
  return (
    <Layout>
        <div className='home' style={{backgroundImage:`url(${Banner})`}}>
          <div  className='header' > 
            WELCOME TO GLINT
          </div>
          
            <div className='headercontainer'>
            <p>We are a creative group<br></br>
              of people who design<br></br>
              influential brands and<br></br>
              digital experiences.
            </p>
            <div className='T-button'>
             <Link to= "/Contact">
              <button className='button-outline'>START A PROJECT</button></Link>
             <Link to="/About">
              <button className='button-outline'>MORE ABOUT US</button></Link>
            </div>

          </div>
          <div className='social-icons'>
           <a style={{color:'white'}}  href='https://www.facebook.com/' > <FacebookOutlinedIcon /></a>
           <a style={{color:'white'}} href='https://x.com/'><TwitterIcon/> </a>
           <a style={{color:'white'}} href='https://www.instagram.com/'><InstagramIcon></InstagramIcon></a>
           <a style={{color:'white'}} href='https://www.whatsapp.com/?lang=en'><WhatsAppIcon></WhatsAppIcon></a>
           <a style={{color:'white'}} href='https://dribbble.com/'> <SportsBasketballIcon/></a>


          </div>
         
        </div>
    </Layout>
  )
}

export default Home
