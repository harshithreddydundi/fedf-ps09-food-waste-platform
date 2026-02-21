export default function Analyst() {
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "green" }}>Data Analyst Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={cardStyle}>
          <h3>Total Food Saved (kg)</h3>
          <p>1,250</p>
        </div>

        <div style={cardStyle}>
          <h3>Meals Provided</h3>
          <p>5,240</p>
        </div>

        <div style={cardStyle}>
          <h3>Monthly Growth</h3>
          <p>18%</p>
        </div>

        <div style={cardStyle}>
          <h3>Efficiency Rate</h3>
          <p>92%</p>
        </div>
      </div>

      <div style={reportBox}>
        📊 Charts & analytics section will display food waste trends and donation reports.
      </div>
    </div>
  );
}

const cardStyle = {
  padding: "20px",
  borderRadius: "10px",
  backgroundColor: "#e8f5e9",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  width: "220px",
  textAlign: "center"
};

const reportBox = {
  marginTop: "30px",
  padding: "20px",
  backgroundColor: "#f0f0f0",
  borderRadius: "8px"
};