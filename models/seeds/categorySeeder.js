// Require related packages
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

const db = require('../../config/mongoose');
const Category = require('../category'); // Make sure this points to the correct model
const categoryList = require('./categories.json').results;

// Success
db.once('open', () => {
  const categories = categoryList.map(category => ({
    type: category.type,
    name: category.name,
    icon: category.icon,
  }));

  Category.create(categories)
    .then(() => {
      console.log('Insert data done...');
      return db.close();
    })
    .then(() => console.log('Database connection closed'))
    .catch((error) => console.error('Error inserting data: ', error));
});
