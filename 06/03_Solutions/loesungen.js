// 06/01 mflix_labs wiederhergestellt (100 Filme: Staffel 1-10 x Part_1-10)
use mflix_labs
db.movies.deleteMany({$and:[{title:{$not:/^Staffel [1-8]:/}},{title:{$not:/Part_[1-6]$/}}]}) // 8
db.movies.deleteMany({title:/^Staffel 10:/})            // 6 (die uebrigen 4 waren schon in Schritt 2 weg)
db.movies.deleteMany({title:/^Staffel (3|6):/})         // 20
db.movies.deleteMany({title:/Part_(2|4)$/})             // 14
db.movies.countDocuments({})                            // 52 uebrig

// 06/02 Film mit vielen IMDb-Votes, tiefem Rating, wenigsten Awards (Kandidaten):
use sample_mflix
db.movies.find({"imdb.votes":{$gt:100000},"imdb.rating":{$lt:5}},{title:1,"imdb.rating":1,"imdb.votes":1,"awards.wins":1,"awards.nominations":1,_id:0}).sort({"awards.wins":1,"awards.nominations":1})
// -> Fifty Shades of Grey (2015): IMDb 4.2, 180353 Votes, 0 Wins, 1 Nominierung
db.movies.deleteOne({title:"Fifty Shades of Grey"})     // (in der Demo-Kopie mflix_demo ausgefuehrt)

// 06/03 Fehler
db.users.replaceOne({"name":"Margaery Baratheon"},{"_id":9,"name":"Margaery Baratheon","email":"Margaery.Baratheon@got.es"})
// WriteError 66: "After applying the update, the (immutable) field '_id' was found to have been altered to _id: 9"
