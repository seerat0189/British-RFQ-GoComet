import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function RFQDetails() {
  const { id } = useParams();
  const [rfq, setRfq] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/rfq/${id}`)
      .then(res => setRfq(res.data));
  }, [id]);

  if (!rfq) return <p>Loading...</p>;

  return (
    <div>
      <h2>{rfq.name}</h2>

      <p>Start: {rfq.startTime}</p>
      <p>Close: {rfq.closeTime}</p>
      <p>Forced Close: {rfq.forcedCloseTime}</p>

      <p>Trigger Window: {rfq.triggerWindow} min</p>
      <p>Extension: {rfq.extensionDuration} min</p>

      <h3>Bids</h3>
      {rfq.bids.length === 0 ? "No bids yet" : rfq.bids.map(b => (
        <div key={b.id}>{b.price}</div>
      ))}
    </div>
  );
}

export default RFQDetails;