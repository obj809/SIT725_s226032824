const mongoose = require('mongoose');
const Planet = require('./models/planet');

const planets = [
    {
        name: "Earth",
        image: "images/earth.jpg",
        type: "Terrestrial",
        moons: 1,
        distanceFromSun: 149.6,
        description: "Our home planet, the only world known to support life."
    },
    {
        name: "Mars",
        image: "images/mars.jpg",
        type: "Terrestrial",
        moons: 2,
        distanceFromSun: 227.9,
        description: "The red planet, home to the tallest volcano in the solar system."
    },
    {
        name: "Jupiter",
        image: "images/jupiter.jpg",
        type: "Gas giant",
        moons: 115,
        distanceFromSun: 778.5,
        description: "The largest planet, a gas giant with a storm bigger than Earth."
    }
];

const seed = async () => {
    await mongoose.connect('mongodb://127.0.0.1:27017/planetsDB');
    await Planet.deleteMany({});
    const inserted = await Planet.insertMany(planets);
    console.log(`Seeded ${inserted.length} planets`);
    await mongoose.disconnect();
};

seed().catch((err) => {
    console.log(err);
    process.exit(1);
});
