function main() {
  const container = document.querySelector(".weather-container");
  // 1. Clear container and show a loading message
  container.innerHTML = `<div class="loading">Loading...</div>`;

  const socket = new WebSocket("ws://localhost:8080/ws/weather");

  /**
   * Displays the weather data in the container
   * @param {object} msg - The parsed weather data object
   */
  function displayData(msg) {
    // 3. Clear the "Loading..." message
    container.innerHTML = "";

    const items = [
      { title: "Location", value: msg.location.name },
      { title: "Region", value: msg.location.region },
      { title: "Country", value: msg.location.country },
      { title: "Local Time", value: msg.location.localtime },
      { title: "Condition", value: msg.current.condition.text },
    ];

    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "weather-card";
      card.innerHTML = `<h1>${item.title}</h1><h2>${item.value}</h2>`;
      container.append(card); // Append to the correct 'container'
    });

    // Append the image to the very last card (the "Condition" card)
    if (container.lastChild) {
      const img = document.createElement("img");
      img.src = msg.current.condition.icon;
      container.lastChild.append(img);
    }
  }

  socket.onopen = () => {
    console.log("connection established");
    // Use the specific ID selector for the input
    const input = document.querySelector("#city").value;
    socket.send(input);
  };

  socket.onmessage = (msg) => {
    // 2. Data has arrived, parse it and call displayData
    // This will replace the "Loading..." message
    const data = JSON.parse(msg.data);
    displayData(data);
  };

  socket.onclose = () => {
    console.log("connection destroyed");
    container.innerHTML = "<p>Connection to weather service lost.</p>";
  };

  // Added error handling
  socket.onerror = (error) => {
    console.error("WebSocket Error:", error);
    container.innerHTML = "<p>Could not connect to weather service. Please try again.</p>";
  };
}