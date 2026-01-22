import app from "./src/app.js";

const PORT = 3000;

const rout = {
  '/': 'você acessou a raiz',
  '/livros': 'você acessou a livros',
  '/admin': 'você acessou a admin',
};

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'Type-Text': 'text/plain' });
//   res.end(rout[req.url]);
// });

app.listen(PORT, () => {
  console.log(`servidor ouvindo na porta ${PORT}`);
});

/*
linha 1 → importa a biblioteca http
linha 3 → cria variavel com a porta que será usada para acessar
linha 4 → cria as variavel com um objeto contendo as rotas, as rotas são definidas com chaves e valores
linha 9 → cria a variavel serviodor e atribui a ela o metodo createServer do http. esse método recebe como argumento um callback com que possui dois argumentos req, res. dentro da callback.
linha 10 → acessamos da propriedade res, que é um objeto, o método writeHead que recebe dois argumentos, o código 200 (resposta de ok da requisição) e um objeto que contem uma chave e um valor definindo o tipo de resposta, nesse caso "Content-Type" : "text/plane".  
linha 11 → acessamos do res a propriedade end que recebe como argumento a resposta do cabeçalho, essa resposta deve ser passada a variavel routs no caso com [] que é a forma de acessar uma propriedade do objeto, dentro do colchete passamos o objeto req com sua propriedade url. essa propriedade contem a url que foi feita na requisição.
linha 14 → acessa a propriedade listen do servidor e passa como primeiro argumento a porta que deve ser escutada, e como segundo argumento uma callback com uma mensagem informando o sucesso na conexão com o servidor

*/
