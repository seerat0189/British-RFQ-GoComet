import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function RFQList() {
  const [rfqs, setRfqs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/rfq")
      .then(res => setRfqs(res.data));
  }, []);

  return (
    <div>
      <h2>RFQ Auctions</h2>
      <Link to="/create">Create RFQ</Link>

      {rfqs.map(rfq => (
        <div key={rfq.id}>
          <h3>{rfq.name}</h3>
          <p>Status: {rfq.status}</p>
          <Link to={`/rfq/${rfq.id}`}>View</Link>
        </div>
      ))}
    </div>
  );
}

export default RFQList;