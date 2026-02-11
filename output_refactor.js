const Film = [
    {
        id: 1,
        judul: 'The Shawshank Redemption',
        tahun: 1994,
        durasi: 142,
        rating: 9.3
    },
    {
        id: 2,
        judul: 'The Godfather',
        tahun: 1972,
        durasi: 175,
        rating: 9.2
    },
    {
        id: 3,
        judul: 'The Godfather Part II',
        tahun: 1974,
        durasi: 202,
        rating: 9.0
    },
    {
        id: 4,
        judul: 'The Godfather Part III',
        tahun: 1990,
        durasi: 162,
        rating: 7.6
    },
    {
        id: 5,
        judul: 'The Dark Knight',
        tahun: 2008,
        durasi: 152,
        rating: 9.1
    },
    {
        id: 6,
        judul: 'Titanic',
        tahun: 1997,
        durasi: 194,
        rating: 7.8
    },
    {
        id: 7,
        judul: 'The Lord of the Rings: The Fellowship of the Ring',
        tahun: 2001,
        durasi: 178,
        rating: 8.8
    },
    {
        id: 8,
        judul: 'The Lord of the Rings: The Two Towers',
        tahun: 2002,
        durasi: 179,
        rating: 8.7
    },
    {
        id: 9,
        judul: 'The Lord of the Rings: The Return of the King',
        tahun: 2003,
        durasi: 201,
        rating: 8.9
    },
    {
        id: 10,
        judul: 'Forrest Gump',
        tahun: 1994,
        durasi: 142,
        rating: 8.8
    }
]

Film.map((film) => {
    console.log(film.id, film.judul, film.tahun, film.durasi, film.rating);
});