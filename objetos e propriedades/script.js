const livro = {
  titulo: "Pequenas respostas para grandes questões.",
  autor: "Sthepen Hawking",
  paginas: 408,
  disponivel: true
};

console.log("Título:", livro.titulo);
console.log("Autor:", livro["autor"]);

livro.editora = "Objetiva";

livro.detalhes = function () {
  return `O livro "${this.titulo}", de ${this.autor}, possui ${this.paginas} páginas, editora ${this.editora} e está ${this.disponivel ? "disponível" : "indisponível"}.`;
};

console.log(livro.detalhes());

const biblioteca = {
  livros: [
    livro,
    {
      titulo: "1984",
      autor: "George Orwell",
      paginas: 328,
      disponivel: false,
      editora: "Companhia das Letras",
      detalhes() {
        return `O livro "${this.titulo}", de ${this.autor}, possui ${this.paginas} páginas e está ${this.disponivel ? "disponível" : "indisponível"}.`;
      }
    }
  ]
};

biblioteca.livros.forEach(l => console.log(l.detalhes()));

function saudar(nome) {
  return `Olá, ${nome}!`;
}


function calcularMedia(n1, n2, n3) {
  return (n1 + n2 + n3) / 3;
}


function apresentarProduto(nomeProduto, preco = 0) {
  return `Produto: ${nomeProduto} — Preço: R$ ${preco.toFixed(2)}`;
}

console.log(saudar("Pedrinho"));
console.log("Média:", calcularMedia(8, 7.5, 9));
console.log(apresentarProduto("Mouse Gamer", 149.90));
console.log(apresentarProduto("Teclado Mecânico"));