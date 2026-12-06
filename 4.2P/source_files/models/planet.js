const mongoose = require('mongoose');

const PlanetSchema = new mongoose.Schema({
    name: String,
    image: String,
    type: String,
    moons: Number,
    distanceFromSun: Number,
    description: String
});

module.exports = mongoose.model('Planet', PlanetSchema);
