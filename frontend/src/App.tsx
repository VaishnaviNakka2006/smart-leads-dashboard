import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [leads, setLeads] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("");

  const fetchLeads = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/leads");
      console.log(res.data);
      setLeads(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const addLead = async () => {
    try {
      await axios.post("http://localhost:5000/api/leads", {
        name,
        email,
        company,
        status,
      });

      fetchLeads();

      setName("");
      setEmail("");
      setCompany("");
      setStatus("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px", color: "white" }}>
      <h1>Smart Leads Dashboard</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        placeholder="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      />

      <button onClick={addLead}>Add Lead</button>

      <hr />

      {leads.length > 0 ? (
        leads.map((lead: any) => (
          <div
            key={lead._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{lead.name}</h3>
            <p>{lead.email}</p>
            <p>{lead.company}</p>
            <p>{lead.status}</p>
          </div>
        ))
      ) : (
        <p>No Leads Found</p>
      )}
    </div>
  );
}

export default App;