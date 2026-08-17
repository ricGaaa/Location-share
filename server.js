const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let lastLocation = null;

app.post("/location", (req, res) => {
  const { latitude, longitude, accuracy, timestamp } = req.body;

  if (
    typeof latitude !== "number" ||
    typeof longitude !== "number"
  ) {
    return res.status(400).json({
      error: "Neispravna lokacija"
    });
  }

  lastLocation = {
    latitude,
    longitude,
    accuracy,
    timestamp
  };

  console.log("Nova lokacija:", lastLocation);

  res.json({
    success: true
  });
});

app.get("/admin", (req, res) => {
  if (!lastLocation) {
    return res.send(`
      <h2>Još nema primljene lokacije.</h2>
    `);
  }

  const {
    latitude,
    longitude,
    accuracy,
    timestamp
  } = lastLocation;

  const mapsUrl =
    "https://www.google.com/maps?q=" +
    latitude + "," + longitude;

  res.send(`
    <h1>Poslednja primljena lokacija</h1>

    <p>Geografska širina: ${latitude}</p>
    <p>Geografska dužina: ${longitude}</p>
    <p>Tačnost: ${accuracy || "nepoznato"} metara</p>
    <p>Vreme: ${timestamp || "nepoznato"}</p>

    <p>
      <a href="${mapsUrl}" target="_blank">
        Otvori lokaciju na Google Maps
      </a>
    </p>
  `);
});

app.listen(PORT, () => {
  console.log("Server radi na portu " + PORT);
});
