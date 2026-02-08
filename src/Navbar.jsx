import { Link } from "react-router-dom";
export default function Navbar() {   
    return (        
        <div className="navbar">
          <div className="logo"><span>Arl Tech</span>  </div>
          <div className="menus"><div className="links">
            <Link to="/" >Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="cta-headers">
            <button  type="submit">s'inscrire</button>
           
          </div></div>
          

        </div>
    );     
    }                                                                   