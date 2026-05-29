export default function AlertPanel({
  alerts,
}) {

  return (
    <div
      style={{
        background:
          "rgba(127,29,29,0.3)",
        border:
          "1px solid #ef4444",
        borderRadius: "10px",
        padding: "15px",
      }}
    >

      <h2
        style={{
          color: "#ef4444",
          marginBottom: "15px",
          fontSize: "20px",
        }}
      >
        Warnings
      </h2>

      {alerts.length === 0 ? (

        <div
          style={{
            color: "#22c55e",
            fontSize: "14px",
          }}
        >
          No Active Alerts
        </div>

      ) : (

        alerts.map(
          (alert, index) => (

            <div
              key={index}
              style={{
                marginBottom: "10px",
                color: "#fca5a5",
                fontSize: "14px",
              }}
            >
              ⚠ {alert}
            </div>

          )
        )

      )}

    </div>
  );
}