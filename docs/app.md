# Filtros de Podcast

### Descrição
um app estilo netflix, aonde possa centralizar diferentes episódios podcast separados por categorias

### Dominio
podcast feitos em videos

### Features
- Listar os episodios podcasts em sessões por categorias
    - [saúde, fitness, mentalidade, humor]
- filtrar episódios por nome de podcast

## Como

### Feature:
- Listar os episodios podcasts em sessões por categorias

### Como vou implementar:

GET: retorna lista de episódio 

response:

```js
[
{
    podcastName: "@CursoemVideo",
    episode: "Vale a Pena Entrar no Mercado de TI?",
    videoId:"KwFrvsnxPW0",
    cover:"https://www.cursoemvideo.com/wp-content/uploads/2025/04/TI-em-2025-1024x576.png",
    link: "https://www.youtube.com/watch?v=KwFrvsnxPW0",
    category: [ "tecnologia", "educação"]
},
{
    podcastName: "@CursoemVideo",
    episode: "Curso Grátis de Inteligência Artificial - @CursoemVideo IA",
    videoId:"70z3vC9mgzo",
    cover:"https://i.ytimg.com/vi/70z3vC9mgzo/maxresdefault.jpg?sqp=-oaymwEXCOADEI4CSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLCYWxYcLQ49A0xq8AR1g5FsrkROpQ",
    link: "https://www.youtube.com/watch?v=jQMbuK6URws&list=PLHz_AreHm4dm24MhlWJYiR_Rm7TFtvs6S",
    category:  [ "tecnologia", "educação"]
},
]````





GET: retorna lista de episódio baseado em um parametro enviado pelo cliente do nome do podcast

