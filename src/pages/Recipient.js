export default function Recipient() {
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "green" }}>Recipient Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={cardStyle}>
          <h3>Available Donations</h3>
          <p>24</p>
        </div>

        <div style={cardStyle}>
          <h3>Requests Sent</h3>
          <p>12</p>
        </div>

        <div style={cardStyle}>
          <h3>Approved Requests</h3>
          <p>9</p>
        </div>

        <div style={cardStyle}>
          <h3>Meals Received</h3>
          <p>2,300</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  padding: "20px",
  borderRadius: "10px",
  backgroundColor: "#e8f5e9",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  width: "200px",
  textAlign: "center"
};                                                          