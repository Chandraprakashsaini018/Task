import { useEffect, useState, useCallback } from "react";
import { useSocket } from "../context/SocketContext.jsx";
import toast from "react-hot-toast";
import OnboardingModal from "../components/OnboardingModal.jsx";
import "./Dashboard.css";

const Dashboard = () => {
  const socket = useSocket();
  const [highestBid, setHighestBid] = useState(1000);
  const [leader, setLeader] = useState("No bids yet");
  const [bidAmount, setBidAmount] = useState("");
  const [showModal, setShowModal] = useState(true);

  useEffect(() => {
    if (!socket) return;

    socket.on("bidUpdate", (data) => {
      setHighestBid(data.amount);
      setLeader(data.bidder);
    });

    socket.on("bidError", (msg) => toast.error(msg));
    socket.on("bidSuccess", (msg) => toast.success(msg));

    return () => {
      socket.off("bidUpdate");
      socket.off("bidError");
      socket.off("bidSuccess");
    };
  }, [socket]);

  const placeBid = useCallback(() => {
    if (!bidAmount) return;

    socket.emit("placeBid", {
      amount: Number(bidAmount),
      bidder: "Dealer_" + Math.floor(Math.random() * 1000)
    });

    setBidAmount("");
  }, [bidAmount, socket]);

  return (
    <div className="dashboard">
      {showModal && <OnboardingModal onClose={() => setShowModal(false)} />}

      <div className="auction-card">
        <h2>Live Auction</h2>

        <div className="bid-info">
          <p>Highest Bid</p>
          <h3>₹ {highestBid}</h3>
        </div>

        <div className="bid-info">
          <p>Leading Bidder</p>
          <h4>{leader}</h4>
        </div>

        <div className="bid-input">
          <input
            type="number"
            value={bidAmount}
            onChange={(e) => setBidAmount(e.target.value)}
            placeholder="Enter bid"
          />
          <button onClick={placeBid}>Place Bid</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;