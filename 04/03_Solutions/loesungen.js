// Aufgabe 04 – Filme in sample_mflix (mongosh: use sample_mflix)
// 01 Leonardo DiCaprio
db.movies.countDocuments({cast: "Leonardo DiCaprio"})                 // 25
db.movies.distinct("genres", {cast: "Leonardo DiCaprio"})
db.movies.find({cast: "Leonardo DiCaprio"}, {title:1, year:1, _id:0}).sort({year:1})
db.movies.countDocuments({directors: "Leonardo DiCaprio"})            // 0
// 02 Drama oder Crime, DiCaprio und Scorsese
db.movies.find({cast: "Leonardo DiCaprio", directors: "Martin Scorsese", genres: {$in: ["Drama","Crime"]}}, {title:1, year:1, _id:0})
// 03 Regex
db.movies.find({title: /^Star Wars/}, {title:1, year:1, _id:0}).sort({year:1})   // 7
db.movies.countDocuments({plot: /spaceship/i})                                   // 12
db.movies.countDocuments({cast: /Hanks$/})                                       // 44
db.movies.countDocuments({title: {$in: [/^Star/, /^Rocky/]}})                    // 58
db.movies.countDocuments({title: {$not: /the/i}})                                // 15143 von 21349
