const express = require("express");

const app = express();

app.use(express.json());

let produtos = [
    {
        id: 1,
        nome: "Mouse",
        preco: 50
    },
    {
        id: 2,
        nome: "Teclado",
        preco: 100
    }
];


app.get("/products", (req, res) => {
    res.status(200).json(produtos);
});


app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    res.status(200).json(produto);
});


app.post("/products", (req, res) => {
    const novoProduto = {
        id: produtos.length + 1,
        nome: req.body.nome,
        preco: req.body.preco
    };

    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
});

// PUT - atualizar completamente um produto
app.put("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    produto.nome = req.body.nome;
    produto.preco = req.body.preco;

    res.status(200).json(produto);
});


app.patch("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    if (req.body.nome) {
        produto.nome = req.body.nome;
    }

    if (req.body.preco) {
        produto.preco = req.body.preco;
    }

    res.status(200).json(produto);
});


app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const indice = produtos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    produtos.splice(indice, 1);

    res.status(204).send();
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});