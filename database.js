const sqlite3 = require('sqlite3') // importar o motor

const { open } = require("sqlite") // importa a tradução do motor 

// criar função assincrona para gerenciar o bando de dados

const criarBanco = async () => {

    // abrir o banco de dados, se não existir ele cria um novo

    const db = await open({ // espere o bando abrir antes de continuar

        filename: './database.db', // nome do arquivo que será criado

        driver: sqlite3.Database // motor que vai realizar as operações
    })


    // criar tabela de produtos 

    await db.exec(
        // se a tabela não existir, crie a tabela produtos com os campos id, nome e preço
        `CREATE TABLE IF NOT EXISTS produtos ( 
            id INTEGER PRIMARY KEY AUTOINCREMENT, -- rg unico e gerado automaticamente
            nome TEXT,                            -- text para o nome do produto                       
            categoria TEXT,                      -- text para a categoria do produto
            quantidade INTEGER,                   -- inteiro para a quantidade do produto
            preco REAL                           -- real para o preço do produto

        )
            
    `)

    console.log('Tabela criada com sucesso!')

    // inserir produtos na tabela (linhas) -c - create - insert

    await db.exec(
        // inserir dados na tabela produtos

        `INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES

        ('Smartphone Motorola G84', 'Eletrônicos', 10, 1499.99),
        ('Notebook Dell Inspiron', 'Eletrônicos', 5, 3499.99),
        ('Cadeira Gamer RGB', 'Móveis', 15, 1200.99)
    `)

    console.log('Produtos inseridos com sucesso!')

    const inventario = await db.all(`SELECT * FROM produtos`) // selecionar todos os produtos da tabela

    console.table(inventario) // exibir o inventário no console

    // Buscando um produto específico 

    const produtoEspecifico = await db.all(
        // selecionar um produto específico pelo id
        ` SELECT preco FROM produtos WHERE id= 1
        `)

    console.log(produtoEspecifico) // exibir o produto específico no console

    // Atualizar informações (U - update)

    await db.run(
        // atualizar o preço do produto com id 2 para 4399.99
        ` UPDATE produtos SET preco = 4399.99 WHERE id = 2
    ` )

    console.log('Preço do notebook Dell Inspiron atualizado com sucesso!')


    const produtoAtualizado = await db.get(
        ` SELECT * FROM produtos WHERE id= 2
        `)

    console.table(produtoAtualizado) // exibir o produto atualizado no console


    // atualizando multiplos campos 

    await db.run(
    // atualizar a quantidade e o preço do produto com id 3
        ` UPDATE produtos 
        SET preco = 5100.99, 
        quantidade = 30
        WHERE id = 2
    ` )

    // deletar um produto (D - delete)

    await db.run(
        // deletar o produto com id 1
        ` DELETE FROM produtos WHERE id = 3
    `)

   // console.log('Cadeira Gamer RGB deletada com sucesso!')

await db.exec(
// inserir um produto na tabela produtos
`INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES

('Mouse', 'Eletrônicos', 20, 99.99)
`)

console.log('Mouse inserido com sucesso!')

}

criarBanco() // chamar a função para criar o banco de dados e a tabela