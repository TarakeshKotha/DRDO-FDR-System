import parameterConfig from "../config/parameterConfig";

export default function TelemetryPanel({
  telemetry,
}) {

  const groupedParameters = {};

  Object.entries(telemetry).forEach(
    ([key, value]) => {

      const config =
        parameterConfig[key];

      if (!config) return;

      const category =
        config.category;

      if (
        !groupedParameters[category]
      ) {

        groupedParameters[
          category
        ] = [];

      }

      groupedParameters[
        category
      ].push({
        key,
        value,
        config,
      });

    }
  );

  return (
    <div>

      <h2
        style={{
          color: "#22d3ee",
          marginBottom: "20px",
          fontSize: "22px",
        }}
      >
        Live Telemetry
      </h2>

      {Object.entries(
        groupedParameters
      ).map(
        ([category, params]) => (

          <div
            key={category}
            style={{
              background:
                "rgba(15,23,42,0.8)",
              border:
                "1px solid #0ea5e9",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
            }}
          >

            <h3
              style={{
                color: "#38bdf8",
                marginBottom: "12px",
                fontSize: "16px",
              }}
            >
              {category}
            </h3>

            {params.map(
              ({
                key,
                value,
                config,
              }) => (

                <div
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    marginBottom: "8px",
                    color: "#e2e8f0",
                    fontSize: "14px",
                  }}
                >

                  <span>
                    {config.label}
                  </span>

                  <span
                    style={{
                      color:
                        "#22d3ee",
                    }}
                  >
                    {String(value)}
                    {" "}
                    {config.unit}
                  </span>

                </div>

              )
            )}

          </div>

        )
      )}

    </div>
  );
}