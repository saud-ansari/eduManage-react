import { Outlet } from "react-router-dom";

import Navbar from "../components/layout/Navbar";

import Sidebar from "../components/layout/Sidebar";

function DashboardLayout() {

    return (

        <div className="dashboard-wrapper">

            <Navbar />

            <div className="dashboard-body d-flex">

                <Sidebar />

                <main className="dashboard-content flex-grow-1 p-4">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default DashboardLayout;