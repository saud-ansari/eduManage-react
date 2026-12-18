import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Users,
    BookOpen,
    GraduationCap
} from "lucide-react";

function Sidebar() {

    const menuItems = [

        {
            title: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },

        {
            title: "Students",
            path: "/students",
            icon: Users
        },

        {
            title: "Courses",
            path: "/courses",
            icon: BookOpen
        },

        {
            title: "Teachers",
            path: "/teachers",
            icon: GraduationCap
        }

    ];

    return (

        <aside className="sidebar bg-white border-end p-3">

            <h6 className="text-muted text-uppercase small mb-3">
                Main Menu
            </h6>

            <ul className="nav nav-pills flex-column gap-2">

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (

                        <li
                            className="nav-item"
                            key={item.path}
                        >

                            <NavLink
                                to={item.path}
                                end={item.path === "/dashboard"}
                                className={({ isActive }) =>

                                    `nav-link d-flex align-items-center gap-3 ${isActive
                                        ? "active"
                                        : "text-dark"
                                    }`

                                }
                            >

                                <Icon size={19} />

                                {item.title}

                            </NavLink>

                        </li>

                    );

                })}

            </ul>

        </aside>

    );

}

export default Sidebar;