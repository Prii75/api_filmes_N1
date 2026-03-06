const express = require('express');
const app = express();

app.use(express.json()) // para o express entender o formato json

app.get('/', (req, res) => {
    res.send('API de Filmes');
})

const PORT = 3000

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
})

// criando um mini banco de dados [{}, {}, {}]

const filmes = [{

    id: 1,
    titulo: 'O Poderoso Chefão',
    genero: 'Drama',
},
{
    id: 2,
    titulo: 'Pulp Fiction',
    genero: 'Crime',
},
{
    id: 3,
    titulo: 'As Branquelas',
    genero: 'comédia',
},
{  
        id: 4,
        titulo: 'Missão Impossível',
        genero: 'Ação',
    }];


// criando uma rota para mostrar os filmes

    app.get('/filmes', (req, res) => {
        res.json(filmes);
    });

    // verbo post é usado para enviar dados do cliente para o servirdor.

    app.post('/filmes', (req, res) => {

        const novoFilme = {
            id: filmes.length + 1,
            titulo:"Olhos Famintos",
            genero:"Terror"
        }

        // adicionar o novo filme no final do array de filmes

        filmes.push(novoFilme);
        res.json(novoFilme);
    })

// console.log(filmes);

// ...............Ganbiarra do bem.............

// app.get('/criar-filme', (req, res) => {

    // const novoFilme = {
        // id: filmes.length + 1,
        // titulo:"Faces da Morte",
        // genero:"Terror"
    // }

    // filmes.push(novoFilme);
    // res.json(novoFilmeTeste);
// })

// Parametros de rota.....
app.get('/filmes/:id', (req, res) => {

    const idQueFoiPegoNaURL = Number(req.params.id);

    const filmeEncontrado = filmes.find(filmes => filmes.id === idQueFoiPegoNaURL);

    res.json(filmeEncontrado);

    // criando um novo filme.....


    app.post('/filmes/:id', (req, res) => {

        filmes.push(req.body)

        res.send('Filme adicionado com sucesso')
       
        app.post('/filmes/:id', (req, res) => {
            const novoFilme = {
                id: filmes.length + 1,
                titulo: req.body.titulo,
                genero: req.body.genero
            };
            filmes.push(novoFilme);
            res.send(novoFilme);
            res.send(`Filme adicionado: ${novoFilme.titulo}`);
        });
})
})


//.........criando rota de series......

// Banco de dados fictício de séries

const series = [
  {
    id: 1,
    titulo: "Stranger Things",
    genero: "Ficção Científica",
  },
  {
    id: 2,
    titulo: "Friends",
    genero: "Comédia",
  },
  {
    id: 3,
    titulo: "O Mentalista",
    genero: "Drama",
  },
];

// Rota de séries
app.get('/series', (req, res) => {

  res.send(series);

});

//....Rota post para adicionar uma nova série....  

app.post('/series', (req, res) => {

  const novaSerie = {
    id: series.length + 1,
    titulo: req.body.titulo,
    genero: req.body.genero
  };

  series.push(novaSerie);
  res.send(`Série adicionada: ${novaSerie.titulo}`);
});