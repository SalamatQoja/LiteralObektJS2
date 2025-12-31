
let Song = [
    {
        id: 1,
        name: 'Rihanna',
        music: 'Time',
        year: 2022       
    },
    {
        id: 2,
        name: 'Chris Brown',
        music: 'forever',
        year: 2009
    },
    {
        id: 3,
        name: 'Timati',
        music: 'Good never',
        year: 2009
    },
    {
        id: 4,
        name: 'Jah Halib',
        music: 'Leyla',
        year: 2019
    },
    {
        id: 5,
        name: 'Shoxrux',
        music: 'Banda',
        year: 2009
    },
    {
        id: 6,
        name: 'Sean Paul',
        music: 'Watch',
        year: 2009
    }
];

let playlist = {
    plays: [],
    addSong: function (id) {
        const playmusic = Song.find(item => item.id === id);
        if(playmusic) {
            this.plays.push(playmusic);
        } else {
            console.log('ne nayden');
        }
    },

    removeSong: function (id) {
        this.plays = this.plays.filter(play => play.id !== id);

    },

    allSong: function() {
        return this.plays.reduce((odds, item) => odds + item.id, 0);
    }
};

playlist.addSong(2);
playlist.addSong(3);
console.log('korzina', playlist.plays);

playlist.removeSong(2);
console.log('posle udalena', playlist.plays);
console.log('vse dobavleni treki', playlist.allSong());
