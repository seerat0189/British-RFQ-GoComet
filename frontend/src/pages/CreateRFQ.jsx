import { useState } from "react";
import axios from "axios";

function CreateRFQ() {
  const [form, setForm] = useState({
    name: "",
    startTime: "",
    closeTime: "",
    forcedCloseTime: "",
    triggerWindow: "",
    extensionDuration: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/api/rfq/create", form);
      alert("RFQ Created!");
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <div>
      <h2>Create RFQ</h2>

      <input name="name" placeholder="RFQ Name" onChange={handleChange} />
      <input type="datetime-local" name="startTime" onChange={handleChange} />
      <input type="datetime-local" name="closeTime" onChange={handleChange} />
      <input type="datetime-local" name="forcedCloseTime" onChange={handleChange} />

      <input name="triggerWindow" placeholder="Trigger Window (min)" onChange={handleChange} />
      <input name="extensionDuration" placeholder="Extension Duration (min)" onChange={handleChange} />

      <button onClick={handleSubmit}>Create</button>
    </div>
  );
}

export default CreateRFQ;