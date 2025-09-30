import Footer from './Footer.jsx'
import { createRoot } from 'react-dom/client'
import './index.css'
import ProfileImage from "./MainContent.jsx";
import {ProfileInfo} from "./MainContent.jsx";
function Card() {
  return (
    // This is a card
    <>
      <div className="card">
        <ProfileImage />
        <ProfileInfo />
        <Footer/>
      </div>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <>
    <Card/>
</>
)