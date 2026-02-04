var express = require("express");
var router = express.Router();
require("node-fetch");
const OWM_API_KEY = process.env.OWM_API_KEY;

router.get("/", (req, res) => {
  fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${OWM_API_KEY}`)
    .then((resp) => resp.json())
    .then((movies) => {
      res.json({ movies: movies.results });
    });
});

module.exports = router;
