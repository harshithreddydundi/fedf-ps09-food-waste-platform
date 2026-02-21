export default function Donor() {
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "green" }}>Food Donor Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={cardStyle}>
          <h3>Total Donations</h3>
          <p>47</p>
        </div>

        <div style={cardStyle}>
          <h3>Active Listings</h3>
          <p>5</p>
        </div>

        <div style={cardStyle}>
          <h3>Completed</h3>
          <p>42</p>
        </div>

        <div style={cardStyle}>
          <h3>Meals Provided</h3>
          <p>5,240</p>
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