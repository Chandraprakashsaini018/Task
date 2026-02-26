import { useNavigate } from "react-router-dom";
import "./Landing.css";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <h1>Real-Time Tyre Auction Platform</h1>
      <p>
        Bid instantly on high-demand re-engineered tyres.
        Experience zero-lag real-time updates.
      </p>
      <button onClick={() => navigate("/dashboard")}>
        Login / Join Auction
      </button>
    </div>
  );
};

export default Landing;