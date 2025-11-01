
import React, {useState} from "react";
import Reactimport ,{ Link } from "react-router-dom";

const Menu = () => {
  const [SelecteMenu, setSelectMenu] = useState(0);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const handleMenuClick = (index) => {
    setSelectMenu(index);

  }
  const handleProfileClick = (index) => {
    setIsProfileOpen(!isProfileOpen);
  }
  const menuClass ="menu";
  const activeMenuClass ="menu selected";
  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        {/* <img src="logo.png" style={{ width: "20px" }} /> */}
        <ul>
          <li>
           <Link to="/" style={{textDecoration:"none"}} className={SelecteMenu===0 ? activeMenuClass:menuClass} onClick={()=>handleMenuClick(0)}>
            <p>dashboard</p>
           </Link>
          </li>
          <li>
           <Link to="/orders" style={{textDecoration:"none"}} className={SelecteMenu===1 ? activeMenuClass:menuClass} onClick={()=>handleMenuClick(1)}>
            <p>Orders</p>
           </Link>
          </li>
          <li>
           <Link to="/holdings" style={{textDecoration:"none"}} className={SelecteMenu===2 ? activeMenuClass:menuClass} onClick={()=>handleMenuClick(2)}>
            <p>Holdings</p>
           </Link>
          </li>
          <li>
            <Link to="/positions" style={{textDecoration:"none"}} className={SelecteMenu===3 ? activeMenuClass:menuClass} onClick={()=>handleMenuClick(3)}>
            <p>Positions</p>
           </Link>
          </li>
          <li>
            <Link to="/funds" style={{textDecoration:"none"}} className={SelecteMenu===4 ? activeMenuClass:menuClass} onClick={()=>handleMenuClick(4)}>
            <p>Funds</p>
           </Link>
          </li>
          <li>
           <Link to="/apps" style={{textDecoration:"none"}} className={SelecteMenu===5 ? activeMenuClass:menuClass} onClick={()=>handleMenuClick(5)}>
            <p>dashboard</p>
           </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}  >
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
