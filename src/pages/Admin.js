export default function Admin() {
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "green" }}>Admin Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={cardStyle}>
          <h3>Total Users</h3>
          <p>412</p>
        </div>

        <div style={cardStyle}>
          <h3>Active Donors</h3>
          <p>342</p>
        </div>

        <div style={cardStyle}>
          <h3>Organizations</h3>
          <p>87</p>
        </div>

        <div style={cardStyle}>
          <h3>Active Listings</h3>
          <p>156</p>
        </div>
      </div>

      <div style={alertStyle}>
        Pending Approvals: 1 user waiting for approval.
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

const alertStyle = {
  marginTop: "30px",
  padding: "15px",
  backgroundColor: "#fff3cd",
  borderRadius: "8px"
};