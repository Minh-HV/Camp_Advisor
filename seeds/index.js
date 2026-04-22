
const mongoose = require('mongoose');
const cities = require('./cities');
const {places, descriptors} = require('./seedHelpers');
const Campground = require('../models/campground');

mongoose.connect('mongodb://localhost:27017/camp_advisor');

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error: "));
db.once("open", () => {
    console.log("Database connected");
});


const sample = array => {
    return array[Math.floor(Math.random() * array.length)];
}

const seedDB = async () => {
    await Campground.deleteMany({});
    for (let i = 0; i < 50; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 20) + 10;
        const camp = new Campground({
            author: '69e1cfb35dcdd9d2935028d3',
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cumque similique excepturi deleniti odio perspiciatis libero voluptate ab officia maiores consectetur reiciendis itaque, incidunt, sequi nemo mollitia unde eos id iusto.',
            price,
            images: [
                {
                    url: 'https://res.cloudinary.com/dytlvle51/image/upload/v1776741767/CampAdvisor/ewsunfe3fhsp9gf3lsvp.jpg',
                    filename: 'CampAdvisor/ewsunfe3fhsp9gf3lsvp'
                },
                {
                    url: 'https://res.cloudinary.com/dytlvle51/image/upload/v1776741767/CampAdvisor/ckdff15ocwfhxqdhpogj.jpg',
                    filename: 'CampAdvisor/ckdff15ocwfhxqdhpogj'
                }

            ]
        })
        await camp.save();
    }
}

seedDB().then(() => {
    mongoose.connection.close();
});

