// Dashboard Page 
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <div className="stats">
          <div className="stat-box">
            <h2>10</h2>
            <p>Total Users</p>
          </div>
          <div className="stat-box">
            <h2>5</h2>
            <p>Total Stores</p>
          </div>
          <div className="stat-box">
            <h2>20</h2>
            <p>Total Ratings</p>
          </div>
        </div>
      </div>
    </div>
  );
}
