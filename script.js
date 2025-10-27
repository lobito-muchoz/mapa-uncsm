const map = L.map('map').setView([12.1345, -86.2530], 17); // Coordenadas vista alegre a univercidad

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Coordenadas de ejemplo dentro del campus
const puntoOrigen = L.latLng(11.943972258673789, -86.1064456101646);
const puntoDestino = L.latLng(12.12761154545288, -86.26989004313494);

L.Routing.control({
  waypoints: [puntoOrigen, puntoDestino],
  router: L.Routing.osrmv1({
    serviceUrl: 'https://router.project-osrm.org/route/v1'
  }),
  lineOptions: {
    styles: [{ color: 'red', weight: 4 }]
  },
  show: false,
  addWaypoints: false
}).addTo(map);