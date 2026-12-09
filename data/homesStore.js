const homes = [
  { id: "1", title: "Sunny Department", city: "Lahore", price: 45000 },
  { id: "2", title: "Garden Villa", city: "Islamabad", price: 90000 },
];

function findHomeById(id) {
  return homes.find((home) => home.id === String(id));
}

function getAllHomes() {
  return homes;
}

module.exports = {
  findHomeById,
  getAllHomes,
};
