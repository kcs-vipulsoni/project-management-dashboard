import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../context/auth/authSlice";
import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";
import StatsCard from "../components/dashboard/StatsCard";

function Dashboard() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <>
            <Sidebar />
            <div className="dashboard">
                <Header />                
                <main className="dashboard-main">
                    <section>
                        <h1>Dashboard</h1>
                        <h2>Welcome, {user.name}</h2>
                        <div>{user.email}</div>
                        <div>Role: {user.role}</div>
                        <div>
                            <StatsCard
                            title="Total Products"
                            value="120"
                            />
                            <StatsCard
                            title="Total Categories"
                            value="12"
                            />

                            <StatsCard
                            title="Active Products"
                            value="105"
                            />
                            <StatsCard
                            title="Low Stock"
                            value="15"
                            />
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}

export default Dashboard;