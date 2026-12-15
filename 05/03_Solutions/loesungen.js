// Aufgabe 05 – Suchen, Paging, $elemMatch
db.movies.find({cast:{$all:["Dean Martin","Frank Sinatra"]}},{title:1,year:1,_id:0})  // 4 Filme (1958-1964)
db.movies.countDocuments({languages:{$all:["French","German"]}})                     // 342
db.movies.countDocuments({languages:["Italian","French"]})                           // 12
db.movies.countDocuments({languages:["French","Italian"]})                           // 18
db.movies.countDocuments({languages:{$all:["Italian","French"]}})                    // 257
db.movies.countDocuments({"tomatoes.viewer.meter":{$gte:99}})                        // 346

// 02 Paging
let findMoviesByGenre = function(genre, pageNumber, pageSize) {
  return db.movies.find({genres: genre, "imdb.rating": {$type: "number"}},
                        {title:1, "imdb.rating":1, _id:0})
    .sort({"imdb.rating": -1, _id: 1})      // _id als Tie-Breaker -> stabile Seiten
    .skip((pageNumber-1)*pageSize).limit(pageSize).toArray();
};

// 03 $elemMatch (mflix_demo.series)
// {"episodes.season":1,"episodes.rating":{$gte:9.0}} -> Bedingungen duerfen von verschiedenen Array-Elementen erfuellt werden
// {episodes:{$elemMatch:{season:1,rating:{$gte:9.0}}}} -> beide Bedingungen muessen im SELBEN Element zutreffen
