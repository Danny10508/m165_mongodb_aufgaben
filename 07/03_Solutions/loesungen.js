// 07/01 The Godfather (Aenderung an Kopie in mflix_demo.movies)
db.movies.updateOne({title:"The Godfather"},{$set:{"imdb.rating":9.2,"imdb.votes":1565120,"tomatoes.viewer.rating":4.76,"tomatoes.viewer.numReviews":733777,"tomatoes.viewer.meter":98}})
db.movies.findOne({title:"The Godfather"},{_id:0,imdb:1,"tomatoes.viewer":1})
// vorher: imdb 9.2 / 1038358 Votes; viewer 4.4 / 725773 / 98
// nachher: imdb 9.2 / 1565120 Votes; viewer 4.76 / 733777 / 98

// 07/02 Array-Updates (mflix_demo.shows)
// $addToSet {genres:"Comedy"} -> 0 geaendert (schon vorhanden); mit $each [Drama,Comedy] -> nur Drama ergaenzt
// $pop {genres:1} entfernt das letzte Element
// $pull {genres:{$regex:/com/i}} entfernt bei Friends "Comedy" UND "Sitcom"
// $push {$each:["Thriller","Neo-Noir"]} und $pull {$in:["Crime","Thriller"]} -> Breaking Bad: [Neo-Noir]
