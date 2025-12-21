import autocannon from "autocannon";

autocannon(
  {
    url: "http://localhost:5500/api/v1/user/create",
    method: "POST",
    connections: 100,
    duration: 30,
    headers: {
      "Content-Type": "application/json",
    },
    setupClient: (client) => {
      client.setBody(
        JSON.stringify({
          email: `user${Math.random()}@test.com`,
          name: "Load Test User",
        })
      );
    },
  },
  console.log
);
