import { NavLink } from "react-router-dom";

import {
  FaHome,
  FaClipboardList,
  FaFolderOpen,
  FaRobot,
  FaChartBar,
  FaCog,
  FaShieldAlt,
  FaExclamationTriangle,
  FaTasks,
} from "react-icons/fa";


function Sidebar() {


  const menuItems = [


    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/dashboard",
    },


    {
      name: "Audits",
      icon: <FaClipboardList />,
      path: "/audits",
    },


    {
      name: "Evidence",
      icon: <FaFolderOpen />,
      path: "/evidence",
    },


    {
      name: "Risks",
      icon: <FaExclamationTriangle />,
      path: "/risks",
    },


    {
      name: "Controls",
      icon: <FaTasks />,
      path: "/controls",
    },


    {
      name: "AI Analysis",
      icon: <FaRobot />,
      path: "/ai-analysis",
    },


    {
      name: "Reports",
      icon: <FaChartBar />,
      path: "/reports",
    },


    {
      name: "Settings",
      icon: <FaCog />,
      path: "/settings",
    },


  ];




  return (

    <aside className="sidebar">


      <div className="sidebar-logo">


        <FaShieldAlt size={34} />


        <div>

          <h2>
            AuditMate AI
          </h2>


          <small>
            Compliance Platform
          </small>


        </div>


      </div>





      <nav className="sidebar-nav">


        {
          menuItems.map((item)=>(


            <NavLink

              key={item.name}

              to={item.path}

              className={({isActive}) =>
                isActive
                ? "nav-item active"
                : "nav-item"
              }

            >


              <span className="nav-icon">

                {item.icon}

              </span>


              <span>

                {item.name}

              </span>


            </NavLink>


          ))
        }


      </nav>





      <div className="sidebar-footer">


        <p>
          Version 1.0
        </p>


        <small>
          © 2026 AuditMate AI
        </small>


      </div>



    </aside>

  );

}


export default Sidebar;