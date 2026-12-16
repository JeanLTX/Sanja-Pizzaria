
// ==========================================
// 1. DADOS DO CARDÁPIO
// ==========================================

// Preços de borda adicional
const BORDAS = [
    { id: 'sem_borda', name: 'Sem Borda Recheada', prices: { P: 0, M: 0, G: 0 } },
    { id: 'catupiry', name: 'Catupiry', prices: { P: 10.00, M: 10.00, G: 10.00 } },
    { id: 'cheddar', name: 'Cheddar', prices: { P: 10.00, M: 10.00, G: 10.00 } },
    { id: 'chocolate', name: 'Chocolate', prices: { P: 10.00, M: 10.00, G: 10.00 } },
    { id: 'mussarela', name: 'Mussarela', prices: { P: 20.00, M: 20.00, G: 20.00 } }
];

// Massa/Broto base: R$ 40,00
// Pizzas Salgadas
const PIZZAS_SALGADAS = [
    { id: 1, name: "À MODA DA CASA", category: "Pizzas Salgadas", desc: "Molho, mussarela, frango, lombo, bacon, tomate e orégano.", img: "assets/modadacasa.webp", type: "pizza", prices: { P: 58.00, M: 58.00, G: 58.00 } },
    { id: 2, name: "ATUM", category: "Pizzas Salgadas", desc: "Molho, mussarela, atum, cebola, azeitona e orégano.", img: "assets/atum.webp", type: "pizza", prices: { P: 52.00, M: 52.00, G: 52.00 } },
    { id: 3, name: "BACON", category: "Pizzas Salgadas", desc: "Molho, mussarela, bacon, cebola e orégano.", img: "assets/bacon.webp", type: "pizza", prices: { P: 55.00, M: 55.00, G: 55.00 } },
    { id: 4, name: "BACON C/ FRITAS", category: "Pizzas Salgadas", desc: "Molho, mussarela, bacon, catupiry e batata frita.", img: "assets/baconcomfritas.webp", type: "pizza", prices: { P: 60.00, M: 60.00, G: 60.00 } },
    { id: 5, name: "BAIACATU", category: "Pizzas Salgadas", desc: "Molho, mussarela, calabresa, catupiry e orégano.", img: "assets/baiacatu.webp", type: "pizza", prices: { P: 55.00, M: 55.00, G: 55.00 } },
    { id: 6, name: "BOLONHESA", category: "Pizzas Salgadas", desc: "Molho, carne-moída temperada, mussarela, pimentão e cebola.", img: "assets/bolonhesa.webp", type: "pizza", prices: { P: 59.00, M: 59.00, G: 59.00 } },
    { id: 7, name: "BRÓCOLIS", category: "Pizzas Salgadas", desc: "Molho, mussarela, brócolis, bacon, azeitona e orégano.", img: "assets/brocolis.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 8, name: "CAIPIRA", category: "Pizzas Salgadas", desc: "Molho, mussarela, frango, milho e orégano.", img: "assets/caipira.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 9, name: "CALABRESA", category: "Pizzas Salgadas", desc: "Molho, mussarela, calabresa, cebola e orégano.", img: "assets/calabresa.webp", type: "pizza", prices: { P: 52.00, M: 52.00, G: 52.00 } },
    { id: 10, name: "CALABRESA C/ CHEDDAR", category: "Pizzas Salgadas", desc: "Molho, mussarela, calabresa, cheddar e orégano.", img: "assets/calabresacomcheddar.webp", type: "pizza", prices: { P: 55.00, M: 55.00, G: 55.00 } },
    { id: 11, name: "CALABRESA MINEIRA", category: "Pizzas Salgadas", desc: "Molho, mussarela, calabresa, milho, bacon e orégano.", img: "assets/calabresamineira.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 12, name: "CALARUFFLES", category: "Pizzas Salgadas", desc: "Molho, mussarela, batata Ruffles, frango, bacon e calabresa.", img: "assets/calaruffles.webp", type: "pizza", prices: { P: 62.00, M: 62.00, G: 62.00 } },
    { id: 13, name: "CINCO QUEIJOS", category: "Pizzas Salgadas", desc: "Molho, mussarela, parmesão, provolone, gorgonzola, catupiry e orégano.", img: "assets/cincoqueijos.webp", type: "pizza", prices: { P: 64.00, M: 64.00, G: 64.00 } },
    { id: 14, name: "CROCANTE", category: "Pizzas Salgadas", desc: "Molho, mussarela, presunto, bacon, milho, batata palha e orégano.", img: "assets/crocante.webp", type: "pizza", prices: { P: 56.00, M: 56.00, G: 56.00 } },
    { id: 15, name: "FAZENDEIRA", category: "Pizzas Salgadas", desc: "Molho, mussarela, frango, milho, bacon, catupiry e orégano.", img: "assets/fazendeira.webp", type: "pizza", prices: { P: 58.00, M: 58.00, G: 58.00 } },
    { id: 16, name: "FAZENDINHA", category: "Pizzas Salgadas", desc: "Molho, mussarela, milho, bacon, catupiry e orégano.", img: "assets/fazendinha.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 17, name: "FILADELPHIA", category: "Pizzas Salgadas", desc: "Molho, mussarela, costela bovina desfiada temperada, tomate e cebola.", img: "assets/filadelphia.webp", type: "pizza", prices: { P: 62.00, M: 62.00, G: 62.00 } },
    { id: 18, name: "FRANCESA", category: "Pizzas Salgadas", desc: "Molho, mussarela, presunto, bacon, azeitona e orégano.", img: "assets/francesa.webp", type: "pizza", prices: { P: 57.00, M: 57.00, G: 57.00 } },
    { id: 19, name: "FRANCHEDDAR", category: "Pizzas Salgadas", desc: "Molho, mussarela, frango, bacon, cheddar e Doritos.", img: "assets/francheddar.webp", type: "pizza", prices: { P: 62.00, M: 62.00, G: 62.00 } },
    { id: 20, name: "FRANGO CAIPIRA", category: "Pizzas Salgadas", desc: "Molho, mussarela, frango, milho, cheddar, calabresa e orégano.", img: "assets/frangocaipira.webp", type: "pizza", prices: { P: 61.00, M: 61.00, G: 61.00 } },
    { id: 21, name: "FRANGO C/ CATUPIRY OU CHEDDAR", category: "Pizzas Salgadas", desc: "Molho, mussarela, frango, catupiry ou cheddar.", img: "assets/frango_com_catupiry_ou_cheddar.webp", type: "pizza", prices: { P: 55.00, M: 55.00, G: 55.00 }, choice: { label: "Escolha o recheio", options: [{ id: "catupiry", label: "Catupiry" }, { id: "cheddar", label: "Cheddar" }] } },
    { id: 22, name: "FRANGO C/ CREME CHEESE", category: "Pizzas Salgadas", desc: "Molho, mussarela, frango, cebola e creme cheese.", img: "assets/frango_com_cream_cheese.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 23, name: "LOMBO", category: "Pizzas Salgadas", desc: "Molho, mussarela, lombo e orégano.", img: "assets/lombo.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 24, name: "LOMBO ESPECIAL", category: "Pizzas Salgadas", desc: "Molho, mussarela, lombo, champignon, catupiry e orégano.", img: "assets/lomboespecial.webp", type: "pizza", prices: { P: 56.00, M: 56.00, G: 56.00 } },
    { id: 25, name: "LOMBO CANADENSE", category: "Pizzas Salgadas", desc: "Molho, mussarela, lombo canadense, abacaxi, bacon e catupiry.", img: "assets/lombocanadense.webp", type: "pizza", prices: { P: 60.00, M: 60.00, G: 60.00 } },
    { id: 26, name: "LOMBO CHEDDAR", category: "Pizzas Salgadas", desc: "Molho, mussarela, lombo, cheddar e azeitona.", img: "assets/lombocheddar.webp", type: "pizza", prices: { P: 55.00, M: 55.00, G: 55.00 } },
    { id: 27, name: "MARGUERITA", category: "Pizzas Salgadas", desc: "Molho, mussarela, parmesão, manjericão e alho.", img: "assets/marguerita.webp", type: "pizza", prices: { P: 52.00, M: 52.00, G: 52.00 } },
    { id: 28, name: "MAIALE", category: "Pizzas Salgadas", desc: "Molho, mussarela, lombo, calabresa, bacon, catupiry e orégano.", img: "assets/maiale.webp", type: "pizza", prices: { P: 57.00, M: 57.00, G: 57.00 } },
    { id: 29, name: "MARINARA", category: "Pizzas Salgadas", desc: "Molho, mussarela, atum, tomate picado, provolone e orégano.", img: "assets/marinara.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 30, name: "MEXICANA", category: "Pizzas Salgadas", desc: "Molho, mussarela, calabresa, ovo, pimenta e cebola.", img: "assets/mexicana.webp", type: "pizza", prices: { P: 53.00, M: 53.00, G: 53.00 } },
    { id: 31, name: "MISTA", category: "Pizzas Salgadas", desc: "Molho, mussarela, presunto, parmesão, tomate e orégano.", img: "assets/mista.webp", type: "pizza", prices: { P: 50.00, M: 50.00, G: 50.00 } },
    { id: 32, name: "MUSSARELA", category: "Pizzas Salgadas", desc: "Molho, mussarela, tomate, azeitona e orégano.", img: "assets/Muçarela.webp", type: "pizza", prices: { P: 50.00, M: 50.00, G: 50.00 } },
    { id: 33, name: "NORDESTINA", category: "Pizzas Salgadas", desc: "Molho, mussarela, carne seca temperada, tomate e cebola.", img: "assets/nordestina.webp", type: "pizza", prices: { P: 55.00, M: 55.00, G: 55.00 } },
    { id: 34, name: "PALMITO ESPECIAL", category: "Pizzas Salgadas", desc: "Molho, mussarela, palmito e milho.", img: "assets/palmitoespecial.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 35, name: "PEPPERONI", category: "Pizzas Salgadas", desc: "Molho, mussarela, pepperoni, cheddar, pimentão, cebola e orégano.", img: "assets/Pepperoni.webp", type: "pizza", prices: { P: 55.00, M: 55.00, G: 55.00 } },
    { id: 36, name: "PORTUGUESA", category: "Pizzas Salgadas", desc: "Molho, mussarela, presunto, ervilha, palmito, ovo e cebola.", img: "assets/portuguesa.webp", type: "pizza", prices: { P: 56.00, M: 56.00, G: 56.00 } },
    { id: 37, name: "ROCA BLANCA", category: "Pizzas Salgadas", desc: "Molho, mussarela, calabresa, catupiry, cebola e alho frito.", img: "assets/rocablanca.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 38, name: "ROMANA", category: "Pizzas Salgadas", desc: "Molho, mussarela, ovo, bacon, tomate e orégano.", img: "assets/romana.webp", type: "pizza", prices: { P: 53.00, M: 53.00, G: 53.00 } },
    { id: 39, name: "TEXANA", category: "Pizzas Salgadas", desc: "Molho, mussarela, frango, bacon, calabresa e orégano.", img: "assets/texana.webp", type: "pizza", prices: { P: 57.00, M: 57.00, G: 57.00 } },
    { id: 40, name: "TOSCANA", category: "Pizzas Salgadas", desc: "Molho, mussarela, calabresa, tomate, cebola, azeitona e orégano.", img: "assets/toscana.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 41, name: "VEGETARIANA", category: "Pizzas Salgadas", desc: "Molho, mussarela, tomate, cebola, palmito, champignon e orégano.", img: "assets/vegetariana.webp", type: "pizza", prices: { P: 54.00, M: 54.00, G: 54.00 } },
    { id: 42, name: "VIENA", category: "Pizzas Salgadas", desc: "Molho, mussarela, lombo, tomate, catupiry, champignon e orégano.", img: "assets/viena.webp", type: "pizza", prices: { P: 57.00, M: 57.00, G: 57.00 } },
    { id: 43, name: "QUATRO QUEIJOS", category: "Pizzas Salgadas", desc: "Molho, mussarela, provolone, parmesão, catupiry e orégano.", img: "assets/quatroqueijos.webp", type: "pizza", prices: { P: 61.00, M: 61.00, G: 61.00 } },
    { id: 44, name: "QUATRO QUEIJOS, FRANGO E BACON", category: "Pizzas Salgadas", desc: "Molho, mussarela, provolone, parmesão, catupiry, frango, bacon e orégano.", img: "assets/quatroqueijosfrangoebacon.webp", type: "pizza", prices: { P: 65.00, M: 65.00, G: 65.00 } },
    { id: 45, name: "SACOLA", category: "Pizzas Salgadas", desc: "Molho, mussarela, catupiry, lombo, bacon, frango, palmito e orégano.", img: "assets/sacola.webp", type: "pizza", prices: { P: 62.00, M: 62.00, G: 62.00 } },
    { id: 46, name: "STROGONOFF", category: "Pizzas Salgadas", desc: "Molho, mussarela, milho, frango, champignon, batata palha e orégano.", img: "assets/strogonoff.webp", type: "pizza", prices: { P: 56.00, M: 56.00, G: 56.00 } },
    { id: 47, name: "MONTE SUA PIZZA", category: "Pizzas Salgadas", desc: "Com até 5 ingredientes.", img: "assets/montesuapizza.webp", type: "pizza", prices: { P: 62.00, M: 62.00, G: 62.00 } }
];

// Preços confirmados pela Sanja para pizzas de 25cm (tamanho M / 6 fatias).
// As demais pizzas de 25cm ficam em R$ 40,00.
const MEDIUM_PIZZA_PRICES = {
    1: 44.00,
    12: 45.00,
    13: 44.00,
    17: 44.00,
    19: 45.00,
    25: 45.00,
    44: 45.00,
    47: 48.00
};

PIZZAS_SALGADAS.forEach(pizza => {
    pizza.prices.M = MEDIUM_PIZZA_PRICES[pizza.id] ?? 40.00;
});

const PIZZAS_DOCES = [
    { id: 50, name: "Rock Braz Açaí", category: "Pizzas Doces", desc: "Açaí, leite em pó, leite condensado.", img: "assets/rockbrazacai.webp", type: "pizza", prices: { P: 60.00, M: 60.00, G: 60.00 } },
    { id: 51, name: "BOLACHA OREO", category: "Pizzas Doces", desc: "Chocolate branco, bolacha Oreo triturada e leite condensado.", img: "assets/bolachaoreo.webp", type: "pizza", prices: { P: 57.00, M: 57.00, G: 57.00 } },
    { id: 52, name: "BIS", category: "Pizzas Doces", desc: "Chocolate ao leite, Bis e leite condensado.", img: "assets/bis.webp", type: "pizza", prices: { P: 58.00, M: 58.00, G: 58.00 } },
    { id: 53, name: "CONFETE", category: "Pizzas Doces", desc: "Chocolate ao leite, confete e leite condensado.", img: "assets/confete.webp", type: "pizza", prices: { P: 57.00, M: 57.00, G: 57.00 } },
    { id: 54, name: "CHOCOLATE DUPLO", category: "Pizzas Doces", desc: "Chocolate ao leite, chocolate branco e leite condensado.", img: "assets/chocolateduplo.webp", type: "pizza", prices: { P: 57.00, M: 57.00, G: 57.00 } },
    { id: 55, name: "BRIGADEIRO", category: "Pizzas Doces", desc: "Chocolate ao leite, granulado e leite condensado.", img: "assets/brigadeiro.webp", type: "pizza", prices: { P: 55.00, M: 55.00, G: 55.00 } },
    { id: 56, name: "PRESTÍGIO", category: "Pizzas Doces", desc: "Chocolate ao leite, coco ralado e leite condensado.", img: "assets/prestigio.webp", type: "pizza", prices: { P: 55.00, M: 55.00, G: 55.00 } },
    { id: 57, name: "ROMEU E JULIETA", category: "Pizzas Doces", desc: "Mussarela, goiabada e leite condensado.", img: "assets/romeuejulieta.webp", type: "pizza", prices: { P: 56.00, M: 56.00, G: 56.00 } },
    { id: 58, name: "QUEIJADINHA", category: "Pizzas Doces", desc: "Mussarela, coco ralado e leite condensado.", img: "assets/queijadinha.webp", type: "pizza", prices: { P: 56.00, M: 56.00, G: 56.00 } }
];

const LANCHES = [
    { id: 60, name: "BURGUINHO", category: "Lanches", desc: "Pão, hambúrguer, maionese, mussarela e batata palha.", img: "assets/burguinho.webp", type: "drink", price: 11.00 },
    { id: 61, name: "MISTO", category: "Lanches", desc: "Pão, mussarela e presunto.", img: "assets/misto.webp", type: "drink", price: 11.00 },
    { id: 62, name: "X-BURGUER", category: "Lanches", desc: "Pão, hambúrguer, maionese, mussarela, presunto, milho e batata palha.", img: "assets/x_burguer.webp", type: "drink", price: 14.00 },
    { id: 63, name: "X-SALADA", category: "Lanches", desc: "Pão, hambúrguer, maionese, mussarela, alface, tomate, milho e batata palha.", img: "assets/xsalada.webp", type: "drink", price: 17.00 },
    { id: 64, name: "AMERICANO", category: "Lanches", desc: "Pão, maionese, mussarela, presunto, ovo, alface, tomate e batata palha.", img: "assets/americano.webp", type: "drink", price: 15.00 },
    { id: 65, name: "X-EGG", category: "Lanches", desc: "Pão, hambúrguer, maionese, mussarela, presunto, ovo, alface, tomate, milho e batata palha.", img: "assets/xegg.webp", type: "drink", price: 18.00 },
    { id: 66, name: "X-FRANGO", category: "Lanches", desc: "Pão, frango, maionese, mussarela, presunto, alface, tomate, milho e batata palha.", img: "assets/xfrango.webp", type: "drink", price: 21.00 },
    { id: 67, name: "X-FRANGO BACON", category: "Lanches", desc: "Pão, frango, maionese, mussarela, presunto, alface, tomate, bacon e batata palha.", img: "assets/xfrangobacon.webp", type: "drink", price: 23.00 },
    { id: 68, name: "X-CALAFRANGO", category: "Lanches", desc: "Pão, frango, maionese, mussarela, presunto, alface, tomate, calabresa, milho e batata palha.", img: "assets/x_calafrango.webp", type: "drink", price: 24.00 },
    { id: 69, name: "X-CALABACON", category: "Lanches", desc: "Pão, frango, maionese, mussarela, presunto, alface, tomate, calabresa, bacon, milho e batata palha.", img: "assets/xcalabacon.webp", type: "drink", price: 24.00 },
    { id: 70, name: "X-CALABRESA", category: "Lanches", desc: "Pão, hambúrguer, maionese, mussarela, presunto, alface, tomate, calabresa e batata palha.", img: "assets/xcalabresa.webp", type: "drink", price: 23.00 },
    { id: 71, name: "X-TUDO", category: "Lanches", desc: "Pão, 2 hambúrgueres, maionese, mussarela, presunto, calabresa, alface, tomate, bacon, milho, ovo e batata palha.", img: "assets/xtudo.webp", type: "drink", price: 26.00 },
    { id: 72, name: "X-BAURU", category: "Lanches", desc: "Pão francês, maionese, tomate, presunto, mussarela e orégano.", img: "assets/xbauru.webp", type: "drink", price: 15.00 },
    { id: 73, name: "X-BACON", category: "Lanches", desc: "Pão, hambúrguer, bacon, maionese, mussarela, presunto, alface, tomate, milho e batata palha.", img: "assets/xbacon.webp", type: "drink", price: 21.00 },
    { id: 74, name: "X-BACON EGG", category: "Lanches", desc: "Pão, hambúrguer, bacon, ovo, maionese, mussarela, presunto, milho e batata palha.", img: "assets/xbaconegg.webp", type: "drink", price: 23.00 },
    { id: 75, name: "X-RANGO", category: "Lanches", desc: "Pão, hambúrguer, bacon, ovo, maionese, mussarela, presunto, milho e batata palha.", img: "assets/xrango.webp", type: "drink", price: 22.00 },
    { id: 76, name: "X-GULOSO", category: "Lanches", desc: "Pão, hambúrguer, maionese, mussarela, frango, presunto, calabresa, bacon, ovo, alface, tomate, catupiry e batata palha.", img: "assets/xguloso.webp", type: "drink", price: 29.00 },
    { id: 77, name: "X-PICANHA SALADA", category: "Lanches", desc: "Pão gourmet, hambúrguer de picanha, queijo prato, alface, tomate, batata palha e maionese.", img: "assets/xpicanhasalada.webp", type: "drink", price: 21.00 },
    { id: 78, name: "X-PICANHA CHEDDAR", category: "Lanches", desc: "Pão gourmet, hambúrguer de picanha, queijo prato, cheddar, batata palha e maionese.", img: "assets/xpicanhacheddar.webp", type: "drink", price: 25.00 },
    { id: 79, name: "X-PICANHA BACON", category: "Lanches", desc: "Pão gourmet, hambúrguer de picanha, queijo prato, ovo, bacon, batata palha e maionese.", img: "assets/xpicanhabacon.webp", type: "drink", price: 26.00 },
    { id: 80, name: "X-PICANHA", category: "Lanches", desc: "Pão gourmet, hambúrguer de picanha, queijo prato, batata palha e maionese.", img: "assets/xpicanha.webp", type: "drink", price: 21.00 }
];

const LANCHES_ARTESANAIS = [
    { id: 81, name: "START", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 90g, maionese Heinz, mussarela, alface e tomate.", img: "assets/start.webp", type: "drink", price: 25.00 },
    { id: 82, name: "FLIP", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 90g, frango empanado, maionese Heinz, mussarela, alface e tomate.", img: "assets/flip.webp", type: "drink", price: 27.00 },
    { id: 83, name: "PRIME", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 90g, queijo cheddar, bacon, cebola caramelizada, maionese Heinz, alface e tomate.", img: "assets/prime.webp", type: "drink", price: 30.00 },
    { id: 84, name: "GOURMET BACON", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 150g, farofa de bacon e cheddar fatiado.", img: "assets/gourmetbacon.webp", type: "drink", price: 28.00 },
    { id: 85, name: "UAI CATUPIRY", category: "Lanches Artesanais", desc: "Pão artesanal, 2 hambúrgueres 90g, queijo prato, ovo, bacon, molho cheddar e catupiry.", img: "assets/uaicatupiry.webp", type: "drink", price: 31.00 },
    { id: 86, name: "SALADA CATUPIRY", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 90g, mussarela, catupiry, bacon, cebola, alface e tomate.", img: "assets/saladacatupiry.webp", type: "drink", price: 28.00 },
    { id: 87, name: "REI CHEDDAR", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 90g, cheddar empanado, molho barbecue, maionese Heinz, alface e tomate.", img: "assets/reicheddar.webp", type: "drink", price: 28.00 },
    { id: 88, name: "UNIVERSITÁRIO", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 90g, mussarela empanada, bacon, ovo, maionese Heinz, cream cheese, alface e tomate.", img: "assets/universitario.webp", type: "drink", price: 30.00 },
    { id: 89, name: "OSTENTAÇÃO", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 90g, cheddar empanado, bacon, maionese de alho e cream cheese.", img: "assets/ostentacao.webp", type: "drink", price: 28.00 },
    { id: 90, name: "GOURMET 4 QUEIJOS", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 150g, mussarela, catupiry, cheddar e queijo prato.", img: "assets/gourmet4queijos.webp", type: "drink", price: 31.00 },
    { id: 91, name: "GOURMET", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 150g, maionese Heinz, queijo prato e barbecue.", img: "assets/gourmet.webp", type: "drink", price: 25.00 },
    { id: 92, name: "GOURMET SALADA", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 150g, maionese Heinz, queijo prato, alface, tomate e barbecue.", img: "assets/gourmetsalada.webp", type: "drink", price: 28.00 },
    { id: 93, name: "GOURMET ACEBOLADO", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 150g, cebola, bacon, maionese Heinz, queijo prato e barbecue.", img: "assets/gourmetacebolado.webp", type: "drink", price: 27.00 },
    { id: 94, name: "GOURMET CHEDDAR", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 150g, cheddar, bacon, ovo, maionese Heinz, queijo prato e barbecue.", img: "assets/gourmetcheddar.webp", type: "drink", price: 28.00 },
    { id: 95, name: "GOURMET CALABRESA", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 150g, queijo prato, tomate, alface, cebola e barbecue.", img: "assets/gourmetcalabresa.webp", type: "drink", price: 28.00 },
    { id: 96, name: "GOURMET 3 QUEIJOS", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 150g, mussarela, cheddar, queijo prato, tomate, alface, maionese Heinz, cheddar e barbecue.", img: "assets/gourmet3queijos.webp", type: "drink", price: 28.00 },
    { id: 98, name: "GOURMET ESPECIAL", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 150g, cheddar, ovo, queijo prato, calabresa, bacon, cebola, maionese Heinz e barbecue.", img: "assets/gourmetespecial.webp", type: "drink", price: 37.00 },
    { id: 99, name: "SMASH DORITOS", category: "Lanches Artesanais", desc: "Pão artesanal, hambúrguer 90g, cheddar, bacon, Doritos e cream cheese.", img: "assets/smashdoritos.webp", type: "drink", price: 27.00 }
];

const PORCOES_INTEIRA = [
    { id: 100, name: "Batata frita", category: "Porções - Inteira", desc: "Crosta crocante da batata dourada.", img: "assets/batatafrita.jpg", type: "drink", prices: { P: 25.00, G: 30.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 101, name: "Batata frita completa", category: "Porções - Inteira", desc: "Mussarela, cheddar e bacon.", img: "assets/batatafritacompleta.jpg", type: "drink", prices: { P: 28.00, G: 32.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 102, name: "Calabresa acebolada", category: "Porções - Inteira", desc: "Calabresa grelhada com cebola caramelizada.", img: "assets/calabresaacebolada.jpg", type: "drink", prices: { P: 25.00, G: 30.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 103, name: "Contra filé acebolado", category: "Porções - Inteira", desc: "Fatias de contra filé com cebola caramelizada.", img: "assets/contrafileacebolado.jpg", type: "drink", prices: { P: 45.00, G: 50.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 104, name: "Linguiça toscana acebolada", category: "Porções - Inteira", desc: "Linguiça toscana grelhada com cebola caramelizada.", img: "assets/liguiçatoscanaacebolada.jpg", type: "drink", prices: { P: 25.00, G: 30.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 105, name: "Mandioca frita", category: "Porções - Inteira", desc: "Mandioca crocante e dourada.", img: "assets/mandiocafrita.jpg", type: "drink", prices: { P: 25.00, G: 30.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } }
];

const PORCOES_MEIA = [
    { id: 106, name: "½ Batata frita com calabresa acebolada", category: "Porções - Meia", desc: "Combinação de batata frita e calabresa.", img: "assets/batatafrita_com_calabresa.jpg", type: "drink", prices: { P: 28.00, G: 32.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 107, name: "½ Batata frita completa com mandioca", category: "Porções - Meia", desc: "Batata frita completa com mandioca frita.", img: "assets/batatafritacompleta_com_mandioca.jpg", type: "drink", prices: { P: 28.00, G: 32.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 108, name: "½ Batata f. comp. c/ contra filé acebolado", category: "Porções - Meia", desc: "Batata frita completa com contra filé.", img: "assets/batatafritacompleta_com_contrafile.jpg", type: "drink", prices: { P: 38.00, G: 40.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 109, name: "½ Mandioca c/ calabresa acebolada", category: "Porções - Meia", desc: "Mandioca frita com calabresa.", img: "assets/mandioca_com_calabresa.jpg", type: "drink", prices: { P: 28.00, G: 30.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 110, name: "½ Linguiça toscana c/ contra filé acebolado", category: "Porções - Meia", desc: "Linguiça toscana com contra filé.", img: "assets/linguiça_com_contrafile.jpg", type: "drink", prices: { P: 40.00, G: 45.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } },
    { id: 111, name: "½ Mandioca c/ contra filé acebolado", category: "Porções - Meia", desc: "Mandioca frita com contra filé.", img: "assets/mandioca_com_contrafile.jpg", type: "drink", prices: { P: 35.00, G: 40.00 }, options: { P: { label: "P", sub: "" }, G: { label: "G", sub: "" } } }
];

const ESFIHA_COMBO_PRICE = 45.00;

const ESFIHAS_SALGADAS = [
    { id: 120, name: "FRANGO", category: "Esfihas Salgadas", desc: "Frango e mussarela.", img: "assets/esfihas/esfihafrango.webp", type: "drink", price: 5.00 },
    { id: 121, name: "FRANGO C/ CATUPIRY", category: "Esfihas Salgadas", desc: "Frango e catupiry.", img: "assets/esfihas/esfihafrango_com_catupiry.webp", type: "drink", price: 6.00 },
    { id: 122, name: "FRANGO C/ CHEDDAR", category: "Esfihas Salgadas", desc: "Frango e cheddar.", img: "assets/esfihas/frango_com_cheddar.webp", type: "drink", price: 6.00 },
    { id: 123, name: "FRANGO C/ CATUPIRY E MUSSARELA", category: "Esfihas Salgadas", desc: "Frango, catupiry e mussarela.", img: "assets/esfihas/esfihafrango_com_catupiry_e_mussarela.webp", type: "drink", price: 6.50 },
    { id: 124, name: "CALABRESA", category: "Esfihas Salgadas", desc: "Calabresa.", img: "assets/esfihas/esfihacalabresa.webp", type: "drink", price: 5.00 },
    { id: 125, name: "CALABRESA C/ CATUPIRY", category: "Esfihas Salgadas", desc: "Calabresa e catupiry.", img: "assets/esfihas/calabresa_com_catupiry.webp", type: "drink", price: 6.00 },
    { id: 126, name: "CALABRESA C/ CHEDDAR", category: "Esfihas Salgadas", desc: "Calabresa e cheddar.", img: "assets/esfihas/calabresa_com_cheddar.webp", type: "drink", price: 6.00 },
    { id: 127, name: "PEPPERONI", category: "Esfihas Salgadas", desc: "Pepperoni e mussarela.", img: "assets/esfihas/esfihapepperoni.webp", type: "drink", price: 5.00 },
    { id: 128, name: "PEPPERONI C/ CHEDDAR", category: "Esfihas Salgadas", desc: "Pepperoni e cheddar.", img: "assets/esfihas/pepperoni_com_cheddar.webp", type: "drink", price: 6.00 },
    { id: 129, name: "BRÓCOLIS", category: "Esfihas Salgadas", desc: "Brócolis, bacon e alho.", img: "assets/esfihas/esfihabrocolis.webp", type: "drink", price: 6.50 },
    { id: 130, name: "ATUM", category: "Esfihas Salgadas", desc: "Atum.", img: "assets/esfihas/esfihaatum.webp", type: "drink", price: 5.00 },
    { id: 131, name: "ATUM C/ BACON", category: "Esfihas Salgadas", desc: "Atum e bacon.", img: "assets/esfihas/atum_com_bacon.webp", type: "drink", price: 6.00 },
    { id: 132, name: "CARNE", category: "Esfihas Salgadas", desc: "Carne e tomate.", img: "assets/esfihas/esfihacarne.webp", type: "drink", price: 5.00 },
    { id: 133, name: "CARNE C/ BACON E TOMATE", category: "Esfihas Salgadas", desc: "Carne, bacon e tomate.", img: "assets/esfihas/carne_com_bacon_e_tomate.webp", type: "drink", price: 6.00 },
    { id: 134, name: "BAURU", category: "Esfihas Salgadas", desc: "Queijo, presunto e tomate.", img: "assets/esfihas/bauru.webp", type: "drink", price: 5.00 },
    { id: 135, name: "MUSSARELA", category: "Esfihas Salgadas", desc: "Mussarela.", img: "assets/esfihas/mussarela.webp", type: "drink", price: 5.00 },
    { id: 136, name: "4 QUEIJOS", category: "Esfihas Salgadas", desc: "Mussarela, provolone, parmesão e catupiry.", img: "assets/esfihas/esfiha4queijos.webp", type: "drink", price: 6.00 },
    { id: 137, name: "4 QUEIJOS C/ CHEDDAR", category: "Esfihas Salgadas", desc: "Mussarela, provolone, parmesão e cheddar.", img: "assets/esfihas/4queijos_com_cheddar.webp", type: "drink", price: 5.00 },
    { id: 138, name: "4 QUEIJOS C/ BACON", category: "Esfihas Salgadas", desc: "Mussarela, provolone, parmesão e bacon.", img: "assets/esfihas/4queijos_com_bacon.webp", type: "drink", price: 6.50 },
    { id: 139, name: "OPÇÃO LIGHT", category: "Esfihas Salgadas", desc: "Palmito e mussarela.", img: "assets/esfihas/opçãolight.webp", type: "drink", price: 5.00 },
    { id: 140, name: "PALMITO ESPECIAL", category: "Esfihas Salgadas", desc: "Palmito, queijo e milho.", img: "assets/esfihas/palmitoespecial.webp", type: "drink", price: 6.00 },
    { id: 141, name: "COMBO DE 10 ESFIHAS", category: "Esfihas Salgadas", desc: "Escolha 10 esfihas doces e/ou salgadas de sua preferência. Você pode combinar e repetir sabores. Combo por R$ 45,00.", img: "assets/esfihas/10esfiha.webp", type: "drink", price: ESFIHA_COMBO_PRICE }
];

const ESFIHAS_DOCES = [
    { id: 142, name: "CHOCOLATE COM GRANULADO OU CONFETE", category: "Esfihas Doces", desc: "Chocolate com granulado ou confete.", img: "assets/esfihas/chocolatecomgragunladoouconfete.webp", type: "drink", price: 7.00, choice: { label: "Escolha a cobertura", options: [{ id: "granulado", label: "Granulado" }, { id: "confete", label: "Confete" }] } },
    { id: 143, name: "PRESTÍGIO", category: "Esfihas Doces", desc: "Chocolate, coco ralado e leite condensado.", img: "assets/esfihas/prestigio.webp", type: "drink", price: 7.00 },
    { id: 144, name: "DOCES DE LEITE", category: "Esfihas Doces", desc: "Queijo, doce de leite e leite condensado.", img: "assets/esfihas/docedeleite.webp", type: "drink", price: 7.00 },
    { id: 145, name: "CHOCOLATE DUO", category: "Esfihas Doces", desc: "Chocolate preto e branco.", img: "assets/esfihas/chocolateduo.webp", type: "drink", price: 7.00 },
    { id: 146, name: "QUEIJADINHA", category: "Esfihas Doces", desc: "Queijo, coco ralado e leite condensado.", img: "assets/esfihas/queijadinha.webp", type: "drink", price: 7.00 },
    { id: 147, name: "ROMEU E JULIETA", category: "Esfihas Doces", desc: "Queijo, goiabada e leite condensado.", img: "assets/esfihas/esfiha_romeu_e_julieta.webp", type: "drink", price: 7.00 },
    { id: 148, name: "CHOCOLATE COM AMENDOIM", category: "Esfihas Doces", desc: "Chocolate com amendoim.", img: "assets/esfihas/chocolate_com_amendoim.webp", type: "drink", price: 7.00 },
];

const BEBIDAS = [
    {
        id: 150, name: "Coca-Cola", category: "Bebidas", desc: "Coca-Cola normal e zero em diferentes tamanhos.",
        img: "assets/coca.webp",
        type: "drink",
        prices: {
            "2L_NORMAL": 15.00,
            "2L_ZERO": 15.00,
            "LATA_NORMAL": 6.00,
            "LATA_ZERO": 6.00,
            "600_NORMAL": 9.00,
            "600_ZERO": 9.00
        },
        options: {
            "2L_NORMAL": { label: "Normal 2L", sub: "2 Litros" },
            "2L_ZERO": { label: "Zero 2L", sub: "2 Litros" },
            "LATA_NORMAL": { label: "Lata normal", sub: "Lata" },
            "LATA_ZERO": { label: "Lata zero", sub: "Lata" },
            "600_NORMAL": { label: "Normal 600ml", sub: "600ml" },
            "600_ZERO": { label: "Zero 600ml", sub: "600ml" }
        }
    },
    {
        id: 151, name: "Guaraná Antarctica", category: "Bebidas", desc: "Guaraná Antarctica em diferentes tamanhos.",
        img: "assets/guarana.webp",
        type: "drink",
        prices: {
            "2L": 13.00,
            "LATA": 6.00,
            "600": 9.00
        },
        options: {
            "2L": { label: "2 Litros", sub: "2L" },
            "LATA": { label: "Lata", sub: "Lata" },
            "600": { label: "600ml", sub: "600ml" }
        }
    },
    {
        id: 152, name: "Fanta", category: "Bebidas", desc: "Fanta nos sabores laranja e uva.",
        img: "assets/fanta.webp",
        type: "drink",
        prices: {
            "LARANJA": 6.00,
            "UVA": 6.00
        },
        options: {
            "LARANJA": { label: "Laranja", sub: "Lata" },
            "UVA": { label: "Uva", sub: "Lata" }
        }
    },
    {
        id: 154, name: "Suco Del Valle", category: "Bebidas", desc: "Suco Del Valle nos sabores uva, pêssego e goiaba.",
        img: "assets/sucodelvalle.webp",
        type: "drink",
        prices: {
            "UVA": 8.00,
            "PESSEGO": 8.00,
            "GOIABA": 8.00
        },
        options: {
            "UVA": { label: "Uva", sub: "Del Valle" },
            "PESSEGO": { label: "Pêssego", sub: "Del Valle" },
            "GOIABA": { label: "Goiaba", sub: "Del Valle" }
        }
    },
    {
        id: 153, name: "Água Mineral", category: "Bebidas", desc: "Água mineral sem gás ou com gás.",
        img: "assets/agua.webp",
        type: "drink",
        prices: {
            "SEM": 3.00,
            "COM": 4.00
        },
        options: {
            "SEM": { label: "Sem Gás", sub: "Água mineral" },
            "COM": { label: "Com Gás", sub: "Água mineral" }
        }
    }
];

// Promoção recorrente de terça a quinta: sabores selecionados por R$ 45,00.
// O valor promocional é aplicado somente ao tamanho G (35cm).
const PROMO_PIZZA_IDS = [2, 3, 5, 7, 8, 9, 16, 18, 23, 27, 30, 31, 32, 21, 34, 35, 36, 38, 43, 46, 40];
const PROMO_PIZZA_PRICE = 45.00;
const PROMO_PIZZA_SIZE = 'G';
const PROMO_PIZZA_DAYS = [2, 3, 4]; // terça, quarta e quinta

const isPromoDay = (date = new Date()) => PROMO_PIZZA_DAYS.includes(date.getDay());

const isPromoPizza = (pizza, selectedChoice = null) => {
    if (!pizza || !PROMO_PIZZA_IDS.includes(pizza.id)) return false;
    // A promoção da arte cita "Frango catupiry", não a opção com cheddar.
    if (pizza.id === 21) return selectedChoice ? selectedChoice.id === 'catupiry' : true;
    return true;
};

const getPizzaPrice = (pizza, size, selectedChoice = null) => {
    const regularPrice = pizza.prices[size];
    if (
        isPromoDay() &&
        size === PROMO_PIZZA_SIZE &&
        isPromoPizza(pizza, selectedChoice)
    ) {
        return PROMO_PIZZA_PRICE;
    }
    return regularPrice;
};

const isPromoActiveForPizza = (pizza, size, selectedChoice = null) =>
    isPromoDay() &&
    size === PROMO_PIZZA_SIZE &&
    isPromoPizza(pizza, selectedChoice);

// Lembrete da promoção nos dias em que ela não está ativa.
// O aviso aparece uma vez por sessão, desce do topo e pode ser fechado
// pelo X, pelo swipe ou automaticamente após 5 segundos.
const PROMO_REMINDER_DELAY = 4500;
const PROMO_REMINDER_DURATION = 5000;
const PROMO_REMINDER_SESSION_KEY = 'sanja-promo-reminder-shown';
const PROMO_REMINDER_TEST_MODE = new URLSearchParams(window.location.search).get('promoTest') === '1';

const showPromoReminder = (force = false) => {
    if (isPromoDay() && !force) return;

    try {
        if (!force) {
            if (sessionStorage.getItem(PROMO_REMINDER_SESSION_KEY) === 'true') return;
            sessionStorage.setItem(PROMO_REMINDER_SESSION_KEY, 'true');
        }
    } catch (e) { }

    const notification = document.createElement('aside');
    notification.className = 'sanja-promo-notification';
    notification.setAttribute('role', 'status');
    notification.setAttribute('aria-live', 'polite');
    notification.innerHTML = '<div class="sanja-promo-notification-icon" aria-hidden="true"><img src="assets/category-icons/pizza1.webp" alt="" width="44" height="44"></div>' +
        '<div class="sanja-promo-notification-content"><strong>🍕 Promoção na Sanja</strong><span>Terça a Quinta • pizzas selecionadas por <strong>R$ 45,00</strong></span></div>' +
        '<button type="button" class="sanja-promo-notification-close" aria-label="Fechar aviso"><i data-lucide="x"></i></button>';

    document.body.appendChild(notification);

    if (window.lucide) {
        lucide.createIcons({ root: notification });
    }

    let closeTimer = null;
    let removeTimer = null;
    let touchStartX = 0;
    let touchStartY = 0;

    const closeNotification = (exitX = '0px', exitY = '-135%') => {
        if (closeTimer) clearTimeout(closeTimer);
        if (removeTimer) clearTimeout(removeTimer);

        notification.classList.remove('is-visible');
        notification.classList.remove('is-dragging');
        notification.classList.add('is-leaving');
        notification.style.setProperty('--sanja-promo-exit-x', exitX);
        notification.style.setProperty('--sanja-promo-exit-y', exitY);
        notification.style.removeProperty('--sanja-promo-drag-x');
        notification.style.removeProperty('--sanja-promo-drag-y');

        removeTimer = setTimeout(() => notification.remove(), 320);
    };

    notification.querySelector('.sanja-promo-notification-close')?.addEventListener('click', closeNotification);

    notification.addEventListener('touchstart', (event) => {
        const touch = event.touches[0];
        if (!touch) return;
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
    }, { passive: true });

    notification.addEventListener('touchmove', (event) => {
        const touch = event.touches[0];
        if (!touch) return;

        const deltaX = touch.clientX - touchStartX;
        const deltaY = touch.clientY - touchStartY;
        if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < 8) return;

        event.preventDefault();
        notification.classList.add('is-dragging');
        notification.style.setProperty('--sanja-promo-drag-x', `${deltaX}px`);
        notification.style.setProperty('--sanja-promo-drag-y', `${deltaY}px`);
    }, { passive: false });

    notification.addEventListener('touchend', (event) => {
        const touch = event.changedTouches[0];
        if (!touch) return;

        const deltaX = touch.clientX - touchStartX;
        const deltaY = touch.clientY - touchStartY;
        const distance = Math.max(Math.abs(deltaX), Math.abs(deltaY));

        notification.classList.remove('is-dragging');

        if (distance >= 60) {
            const horizontalSwipe = Math.abs(deltaX) > Math.abs(deltaY);
            const exitX = horizontalSwipe ? (deltaX > 0 ? '120vw' : '-120vw') : '0px';
            const exitY = horizontalSwipe ? '0px' : (deltaY > 0 ? '120vh' : '-135%');
            closeNotification(exitX, exitY);
            return;
        }

        notification.style.removeProperty('--sanja-promo-drag-x');
        notification.style.removeProperty('--sanja-promo-drag-y');
    }, { passive: true });

    requestAnimationFrame(() => notification.classList.add('is-visible'));
    closeTimer = setTimeout(closeNotification, PROMO_REMINDER_DURATION);
};

const schedulePromoReminder = () => {
    if (isClosedToday()) return;
    if (isPromoDay() && !PROMO_REMINDER_TEST_MODE) return;
    window.setTimeout(() => showPromoReminder(PROMO_REMINDER_TEST_MODE), PROMO_REMINDER_DELAY);
};

const COMBOS = [
    {
        id: "kids",
        name: "Combo Kids",
        badge: "Kids",
        desc: "Um combo especial para a criançada: burguinho acompanhado de batata frita e Coca-Cola de 200 ml.",
        itens: ["1 Burguinho", "Batata frita", "Coca-Cola 200 ml"],
        price: 20.00,
        obs: "",
        img: "assets/combos/combokids.webp",
        type: "combo",
        directAdd: true,
        details: "1 Burguinho (pão, hambúrguer, maionese, mussarela e batata palha) + batata frita + Coca-Cola 200 ml."
    },
    {
        id: "casal-lanches",
        name: "Combo Casal",
        badge: "Casal",
        desc: "Perfeito para dividir! Dois hambúrgueres caprichados, batata frita, calabresa acebolada e Coca-Cola de 600 ml.",
        itens: ["1 X-Salada", "1 X-Bacon", "Batata frita", "Calabresa acebolada", "Coca-Cola 600 ml"],
        price: 62.50,
        obs: "",
        img: "assets/combos/combocasal.webp",
        type: "combo",
        directAdd: true,
        details: "1 X-Salada + 1 X-Bacon + batata frita + calabresa acebolada + Coca-Cola 600 ml."
    },
    {
        id: "familia-lanches",
        name: "Combo Família",
        badge: "Família",
        desc: "Uma opção completa para reunir todo mundo: quatro hambúrgueres, batata frita, calabresa, mandioca frita e Guaraná Antarctica de 2 litros.",
        itens: ["2 X-Saladas", "2 X-Búrgueres", "Batata frita", "Calabresa", "Mandioca frita", "Guaraná Antarctica 2 L"],
        price: 105.00,
        obs: "",
        img: "assets/combos/combofamilia.webp",
        type: "combo",
        directAdd: true,
        details: "2 X-Saladas + 2 X-Búrgueres + batata frita + calabresa + mandioca frita + Guaraná Antarctica 2 L."
    }
];

// O combo de 10 esfihas tamb?m ganha destaque na grade principal de combos.
COMBOS.push({
    ...ESFIHAS_SALGADAS.find(item => item.id === 141),
    badge: "10 ESFIHAS",
    desc: "Escolha 10 esfihas doces e/ou salgadas e monte sua combina\u00e7\u00e3o favorita.",
    itens: ["10 esfihas doces e/ou salgadas"],
    obs: "Escolha e combine os sabores no pr\u00f3ximo passo."
});

const TRADITIONAL_SABORES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47];
const SWEET_SABORES = [50, 51, 52, 53, 54, 55, 56, 57, 58];

const ALL_PIZZA_FLAVORS = [...PIZZAS_SALGADAS, ...PIZZAS_DOCES];

// ESTRUTURA DE CATEGORIAS
const CATEGORIES = [
    { id: 'combos', label: '🔥 Combos', items: COMBOS, type: 'combo' },
    { id: 'salgadas', label: 'Pizzas Salgadas', items: PIZZAS_SALGADAS },
    { id: 'meio-a-meio', label: 'Monte sua Pizza (Meio a Meio)', items: [{ id: 'meio-a-meio-card' }], type: 'half' },
    { id: 'doces', label: 'Pizzas Doces', items: PIZZAS_DOCES },
    { id: 'lanches', label: 'Lanches', items: LANCHES, type: 'drink' },
    { id: 'lanches_artesanais', label: 'Lanches Artesanais', items: LANCHES_ARTESANAIS, type: 'drink' },
    { id: 'porcoes_inteira', label: 'Porções - Inteira', items: PORCOES_INTEIRA, type: 'drink' },
    { id: 'porcoes_meia', label: 'Porções - Meia', items: PORCOES_MEIA, type: 'drink' },
    { id: 'esfihas_sal', label: 'Esfihas Salgadas', items: ESFIHAS_SALGADAS, type: 'drink' },
    { id: 'esfihas_doces', label: 'Esfihas Doces', items: ESFIHAS_DOCES, type: 'drink' },
    { id: 'bebidas', label: 'Bebidas', items: BEBIDAS, type: 'drink' }
];



// ENTREGA
// Taxas fixas por região informadas pela Sanja.
// Regiões conhecidas usam as taxas fixas do Luan; regiões não identificadas usam rota e R$ 1,50/km ida e volta (mínimo R$ 4,00).
const TAXAS_ENTREGA = [
    { id: 'centro', name: 'Centro', fee: 4.00 },
    { id: 'alto-da-gloria', name: 'Alto da Glória', fee: 4.00 },
    { id: 'alvorada', name: 'Alvorada', fee: 4.00 },
    { id: 'aparecida', name: 'Aparecida', fee: 4.00 },
    { id: 'avenida', name: 'Avenida', fee: 4.00 },
    { id: 'bela-vista', name: 'Bela Vista', fee: 4.00 },
    { id: 'chacara-abel-pinheiro', name: 'Chácara Abel Pinheiro', fee: 4.00 },
    { id: 'estacao', name: 'Estação', fee: 4.00 },
    { id: 'horizonte-azul', name: 'Horizonte Azul', fee: 4.00 },
    { id: 'jardim-vargem-grande', name: 'Jardim Vargem Grande', fee: 4.00 },
    { id: 'nossa-senhora-aparecida', name: 'Nossa Senhora Aparecida', fee: 4.00 },
    { id: 'rodovia', name: 'Rodovia', fee: 4.00 },
    { id: 'sao-francisco', name: 'São Francisco', fee: 4.00 },
    { id: 'tijuco-preto', name: 'Tijuco Preto', fee: 4.00 },
    { id: 'vargem-grande', name: 'Vargem Grande', fee: 4.00 },
    { id: 'virgem-grande', name: 'Virgem Grande', fee: 4.00 },
    { id: 'cidade', name: 'Outra região (calcular pelo trajeto)', fee: null },
    { id: 'boa-vista', name: 'Boa Vista', fee: 30.00 },
    { id: 'anhumas', name: 'Anhumas', fee: 25.00 },
    { id: 'arrozal', name: 'Arrozal', fee: 20.00 },
    { id: 'alegre-de-baixo', name: 'Alegre de baixo', fee: 25.00 },
    { id: 'alegre-de-cima', name: 'Alegre de cima', fee: 30.00 },
    { id: 'anzol', name: 'Anzol', fee: 20.00 },
    { id: 'can-can-de-baixo', name: 'Can Can de baixo', fee: 6.00 },
    { id: 'can-can-cima', name: 'Can Can cima', fee: 8.00 },
    { id: 'cachoeirinha', name: 'Cachoeirinha', fee: 25.00 },
    { id: 'cruz-vera', name: 'Cruz Vera', fee: 25.00 },
    { id: 'vale-do-girassol', name: 'Vale do girassol', fee: 15.00 },
    { id: 'sao-gabriel', name: 'São Gabriel', fee: 18.00 },
    { id: 'japao', name: 'Japão', fee: 50.00 },
    { id: 'luminosa', name: 'Luminosa', fee: 50.00 },
    { id: 'bom-sucesso-comeco', name: 'Bom sucesso começo', fee: 18.00 },
    { id: 'serra', name: 'Serra', fee: 25.00 },
    { id: 'bengalau', name: 'Bengalau', fee: 15.00 },
    { id: 'serra-dos-mendonca', name: 'Serra dos Mendonça', fee: 15.00 },
    { id: 'farias-ate-o-radar', name: 'Farias até o radar', fee: 18.00 },
    { id: 'frei-oreste', name: 'Frei Oreste', fee: 6.00 },
    { id: 'estacao-dias', name: 'Estação Dias', fee: 20.00 },
    { id: 'floresta', name: 'Floresta', fee: 50.00 },
    { id: 'teodoros', name: 'Teodoros', fee: 30.00 },
    { id: 'piraquara', name: 'Piraquara', fee: 18.00 },
    { id: 'prainha', name: 'Prainha', fee: 18.00 },
    { id: 'loba', name: 'Loba', fee: 8.00 },
    { id: 'lagos-da-serra', name: 'Lagos da Serra', fee: 15.00 },
    { id: 'parque-exposicao', name: 'Parque exposição', fee: 10.00 },
    { id: 'retiro-anhumas', name: 'Retiro Anhumas', fee: 30.00 }
];

const normalizeSearchText = value => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

// ==========================================
// 2. ESTADO DA APLICAÇÃO (STATE)
// ==========================================
let cart = [];
let checkoutData = {
    name: '',
    phone: '',
    address: '',
    location: null,
    locationReverseResult: null,
    locationVerification: null,
    routeQuote: null,
    routeDestinationSource: null,
    routeCalculationStatus: 'idle',
    routeCalculationError: null,
    deliveryRegion: null,
    orderType: 'delivery',
    paymentMethod: '',
    pixPaymentScreen: false,
    pixContinueToWhatsApp: false,
    pixPaymentReference: '',
    pixShortCode: '',
    pixPaymentAmount: null,
    pixPaymentPayload: '',
    pixOrderSupabaseId: null,
    pixOrderRegistrationPromise: null
};

// ==========================================
// 3. STORAGE E FUNÇÕES AUXILIARES
// ==========================================
const loadCart = () => {
    try {
        const saved = localStorage.getItem('sanja-pizzaria-cart');
        if (saved) cart = JSON.parse(saved);
        updateCartUI();
    } catch (e) { console.warn("LocaleStorage unavailable"); }
};

const saveCart = () => {
    try { localStorage.setItem('sanja-pizzaria-cart', JSON.stringify(cart)); } catch (e) { }
    saveCheckoutDraft();
};

const CHECKOUT_DRAFT_KEY = 'sanja-pizzaria-checkout-draft-v1';

function saveCheckoutDraft() {
    try {
        const draft = {
            savedAt: Date.now(),
            name: checkoutData.name,
            phone: checkoutData.phone,
            address: checkoutData.address,
            location: checkoutData.location,
            locationReverseResult: checkoutData.locationReverseResult,
            locationVerification: checkoutData.locationVerification,
            routeQuote: checkoutData.routeQuote,
            routeDestinationSource: checkoutData.routeDestinationSource,
            deliveryRegion: checkoutData.deliveryRegion,
            orderType: checkoutData.orderType,
            paymentMethod: checkoutData.paymentMethod,
            pixPaymentScreen: checkoutData.pixPaymentScreen,
            pixPaymentReference: checkoutData.pixPaymentReference,
            pixPaymentAmount: checkoutData.pixPaymentAmount,
            pixPaymentPayload: checkoutData.pixPaymentPayload
        };
        localStorage.setItem(CHECKOUT_DRAFT_KEY, JSON.stringify(draft));
    } catch (error) {
        console.warn('Não foi possível salvar o rascunho do pedido neste navegador.', error);
    }
}

function restoreCheckoutDraft() {
    try {
        const raw = localStorage.getItem(CHECKOUT_DRAFT_KEY);
        if (!raw) return false;
        const draft = JSON.parse(raw);
        if (!draft || typeof draft !== 'object' || Date.now() - Number(draft.savedAt || 0) > 7 * 24 * 60 * 60 * 1000) {
            localStorage.removeItem(CHECKOUT_DRAFT_KEY);
            return false;
        }
        for (const key of ['name', 'phone', 'address', 'location', 'locationReverseResult', 'locationVerification', 'routeQuote', 'routeDestinationSource', 'deliveryRegion', 'orderType', 'paymentMethod', 'pixPaymentScreen', 'pixPaymentReference', 'pixShortCode', 'pixPaymentAmount', 'pixPaymentPayload']) {
            if (Object.prototype.hasOwnProperty.call(draft, key)) checkoutData[key] = draft[key];
        }
        if (!['delivery', 'pickup'].includes(checkoutData.orderType)) checkoutData.orderType = 'delivery';
        checkoutData.pixContinueToWhatsApp = false;
        checkoutData.pixOrderSupabaseId = null;
        checkoutData.pixOrderRegistrationPromise = null;
        return true;
    } catch (error) {
        console.warn('Não foi possível recuperar o rascunho do pedido.', error);
        return false;
    }
}

function clearCheckoutDraft() {
    try { localStorage.removeItem(CHECKOUT_DRAFT_KEY); } catch (error) { }
}

const currencyFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const formatCurrency = (val) => currencyFormatter.format(val);

const showToast = (msg) => {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    if (!toast) return;

    msgEl.textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('toast-animate');
    setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('toast-animate');
    }, 3000);
};

// ==========================================
// 4. LÓGICA DO CARRINHO
// ==========================================
const addToCart = (item) => {
    const existingIndex = cart.findIndex(c =>
        c.name === item.name && c.type === item.type && c.details === item.details
    );

    if (existingIndex > -1) {
        cart[existingIndex].quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`${item.name} adicionado!`);
};

const removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
};

const updateCartItemQuantity = (index, delta) => {
    const newQty = cart[index].quantity + delta;
    if (newQty < 1) {
        removeFromCart(index);
    } else {
        cart[index].quantity = newQty;
        saveCart();
        updateCartUI();
    }
};

const getCartTotal = () => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

let deliveryRouteCalculationPromise = null;
let deliveryRouteCalculationKey = '';

function getDeliveryRouteKey() {
    const location = checkoutData.location;
    const source = checkoutData.routeDestinationSource || (location && !['outside-area', 'error'].includes(checkoutData.locationVerification?.status) ? 'gps' : 'address');
    if (source === 'gps' && location) {
        return 'gps:' + Number(location.latitude).toFixed(5) + ',' + Number(location.longitude).toFixed(5);
    }
    return 'address:' + normalizeLocationArea(checkoutData.address);
}

function hasCurrentRouteQuote() {
    return Boolean(
        checkoutData.routeQuote &&
        checkoutData.routeQuote.key === getDeliveryRouteKey() &&
        Number.isFinite(Number(checkoutData.routeQuote.fee))
    );
}

function isDeliveryFeeReady() {
    if (checkoutData.orderType === 'pickup') return true;
    const region = checkoutData.deliveryRegion;
    if (!region) return false;
    if (region.id === 'cidade') return hasCurrentRouteQuote();
    return Number.isFinite(Number(region.fee));
}

const getDeliveryFee = () => {
    if (checkoutData.orderType === 'pickup') return 0;
    if (checkoutData.deliveryRegion?.id === 'cidade') {
        return hasCurrentRouteQuote() ? Number(checkoutData.routeQuote.fee) : 0;
    }
    return checkoutData.deliveryRegion?.fee || 0;
};

function getDeliveryFeeDisplayText() {
    if (checkoutData.orderType === 'pickup') return formatCurrency(0);
    if (!checkoutData.deliveryRegion) return 'Selecione a regi\u00e3o';
    if (checkoutData.deliveryRegion.id !== 'cidade') return formatCurrency(checkoutData.deliveryRegion.fee);
    if (hasCurrentRouteQuote()) return formatCurrency(checkoutData.routeQuote.fee);
    if (checkoutData.routeCalculationStatus === 'calculating') return 'Calculando rota...';
    if (checkoutData.routeCalculationStatus === 'error') return 'Tente novamente';
    return checkoutData.location || normalizeLocationArea(checkoutData.address).length >= 5
        ? 'Aguardando calculo'
        : 'Informe endere\u00e7o ou GPS';
}

function getDeliveryRegionSelectedFeeLabel(region) {
    if (region.id !== 'cidade') return formatCurrency(region.fee);
    if (hasCurrentRouteQuote()) return formatCurrency(checkoutData.routeQuote.fee);
    if (checkoutData.routeCalculationStatus === 'calculating') return 'Calculando...';
    if (checkoutData.routeCalculationStatus === 'error') return 'Tente novamente';
    return 'Por calcular';
}

function resetRouteCalculation() {
    checkoutData.routeQuote = null;
    checkoutData.routeDestinationSource = null;
    checkoutData.routeCalculationStatus = 'idle';
    checkoutData.routeCalculationError = null;
}

function handleDeliveryAddressInput(value) {
    checkoutData.address = value;
    const shouldUseAddress = !checkoutData.location || checkoutData.routeDestinationSource === 'address'
        || ['outside-area', 'error'].includes(checkoutData.locationVerification?.status);
    if (checkoutData.deliveryRegion?.id === 'cidade' && shouldUseAddress) {
        resetRouteCalculation();
        checkoutData.routeDestinationSource = 'address';
        checkoutData.locationVerification = {
            status: 'unverified',
            message: 'Endere\u00e7o alterado. A taxa ser\u00e1 recalculada pela rota ao sair deste campo.'
        };
        updateDeliveryLocationVerificationUI();
    }
    updateCheckoutForm();
}

function handleDeliveryAddressBlur(value) {
    checkoutData.address = value;
    const shouldUseAddress = !checkoutData.location || checkoutData.routeDestinationSource === 'address'
        || ['outside-area', 'error'].includes(checkoutData.locationVerification?.status);
    if (checkoutData.deliveryRegion?.id === 'cidade' && shouldUseAddress) {
        calculateRouteDeliveryFee();
    }
}

async function calculateRouteDeliveryFee() {
    if (checkoutData.orderType !== 'delivery' || checkoutData.deliveryRegion?.id !== 'cidade') return null;

    const useGps = checkoutData.routeDestinationSource
        ? checkoutData.routeDestinationSource === 'gps'
        : Boolean(checkoutData.location && !['outside-area', 'error'].includes(checkoutData.locationVerification?.status));
    if (!checkoutData.routeDestinationSource) checkoutData.routeDestinationSource = useGps ? 'gps' : 'address';
    const key = getDeliveryRouteKey();
    if (hasCurrentRouteQuote()) return checkoutData.routeQuote;
    if (deliveryRouteCalculationPromise && deliveryRouteCalculationKey === key) {
        return deliveryRouteCalculationPromise;
    }
    if (!useGps && normalizeLocationArea(checkoutData.address).length < 5) {
        checkoutData.routeCalculationStatus = 'idle';
        checkoutData.locationVerification = {
            status: 'unverified',
            message: 'Informe a rua e o n\u00famero ou envie sua localiza\u00e7o atual para calcular o frete pela rota.'
        };
        updateDeliveryLocationVerificationUI();
        updateCheckoutForm();
        return null;
    }

    const config = window.SUPABASE_CONFIG;
    if (!config?.url || !config?.publishableKey) {
        checkoutData.routeCalculationStatus = 'error';
        checkoutData.routeCalculationError = 'Configuracao indisponivel';
        checkoutData.locationVerification = {
            status: 'error',
            message: 'N\u00e3o foi poss\u00edvel calcular a taxa automaticamente. Confira o endere\u00e7o ou envie sua localiza\u00e7o novamente.'
        };
        updateDeliveryLocationVerificationUI();
        updateCheckoutForm();
        return null;
    }

    checkoutData.routeCalculationStatus = 'calculating';
    checkoutData.routeCalculationError = null;
    checkoutData.locationVerification = {
        status: 'checking',
        message: 'Calculando a rota de carro entre a Sanja e o endere\u00e7o de entrega...'
    };
    updateDeliveryLocationVerificationUI();
    updateCheckoutForm();

    const requestBody = { action: 'route', address: checkoutData.address };
    if (useGps) {
        requestBody.latitude = checkoutData.location.latitude;
        requestBody.longitude = checkoutData.location.longitude;
        requestBody.accuracy = checkoutData.location.accuracy;
    }

    const task = (async () => {
        try {
            const response = await fetch(config.url.replace(/\/$/, '') + '/functions/v1/verify-delivery-region', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', apikey: config.publishableKey },
                body: JSON.stringify(requestBody)
            });
            const payload = await response.json().catch(() => ({}));
            if (!response.ok || !payload.ok || !Number.isFinite(Number(payload.fee)) || !Number.isFinite(Number(payload.distanceKm))) {
                throw new Error(payload.error || 'Route calculation failed');
            }
            if (key !== getDeliveryRouteKey() || checkoutData.deliveryRegion?.id !== 'cidade') return null;

            checkoutData.routeQuote = { ...payload, key };
            checkoutData.routeCalculationStatus = 'success';
            const minimumNote = Number(payload.calculatedRoundTripFee) < Number(payload.minimumFee)
                ? '; aplicada a taxa minima de R$ 4,00'
                : '';
            const originApproximationNote = payload.originApproximate
                ? ' O número 56 não foi confirmado pelo mapa; usamos um ponto de referência da Praça Sagrados Corações, então o frete é estimado.'
                : '';
            checkoutData.locationVerification = {
                status: payload.originApproximate ? 'route-approximate' : 'route',
                message: 'Taxa calculada pela rota de carro: ' + Number(payload.distanceKm).toFixed(2)
                    + ' km (ida) x 2 x R$ 1,50/km' + minimumNote + originApproximationNote
                    + '. Frete: ' + formatCurrency(payload.fee) + '.'
            };
            updateDeliveryRegionSelectedDisplay();
            updateDeliveryLocationVerificationUI();
            updateCheckoutForm();
            return checkoutData.routeQuote;
        } catch (error) {
            console.warn('Calculo de rota nao concluido:', error);
            if (key === getDeliveryRouteKey() && checkoutData.deliveryRegion?.id === 'cidade') {
                checkoutData.routeQuote = null;
                checkoutData.routeCalculationStatus = 'error';
                checkoutData.routeCalculationError = String(error?.message || 'Route calculation failed');
                checkoutData.locationVerification = {
                    status: 'error',
                    message: 'N\u00e3o conseguimos calcular a taxa automaticamente. Confira o endere\u00e7o ou envie sua localiza\u00e7o atual; se o problema continuar, selecione uma regi\u00e3o conhecida.'
                };
                updateDeliveryRegionSelectedDisplay();
                updateDeliveryLocationVerificationUI();
                updateCheckoutForm();
            }
            return null;
        } finally {
            if (deliveryRouteCalculationKey === key) {
                deliveryRouteCalculationPromise = null;
                deliveryRouteCalculationKey = '';
            }
        }
    })();

    deliveryRouteCalculationKey = key;
    deliveryRouteCalculationPromise = task;
    return task;
}

function updateDeliveryRegionSelectedDisplay() {
    const selected = document.getElementById('delivery-region-selected');
    const region = checkoutData.deliveryRegion;
    if (!selected || !region) return;
    selected.innerHTML = '<span>' + region.name + '</span><strong>' + getDeliveryRegionSelectedFeeLabel(region) + '</strong>';
    selected.classList.remove('hidden');
}

function getDeliveryRegionMatches(query = '') {
    const normalizedQuery = normalizeSearchText(query);
    if (!normalizedQuery) return TAXAS_ENTREGA;

    return TAXAS_ENTREGA
        .filter(region => normalizeSearchText(region.name).includes(normalizedQuery));
}

function renderDeliveryRegionResults(query = '') {
    const results = document.getElementById('delivery-region-results');
    if (!results) return;

    const matches = getDeliveryRegionMatches(query);

    if (matches.length === 0) {
        results.innerHTML = `
            <div class="delivery-region-empty">
                Nenhuma região encontrada.<br>
                <span>Tente outro termo.</span>
            </div>
        `;
        results.classList.remove('hidden');
        return;
    }

    results.innerHTML = matches.map(region => `
        <button type="button" class="delivery-region-option" onclick="selectDeliveryRegion('${region.id}')">
            <span class="min-w-0">
                <span class="delivery-region-option-name">${region.name}</span>
                <span class="delivery-region-option-sub">${region.id === 'cidade' ? 'Frete calculado pela distância' : 'Taxa fixa de entrega'}</span>
            </span>
            <strong>${region.id === 'cidade' ? 'Por rota' : formatCurrency(region.fee)}</strong>
        </button>
    `).join('');

    results.classList.remove('hidden');
}

function openDeliveryRegionSearch() {
    const input = document.getElementById('delivery-region-search');
    if (!input) return;
    renderDeliveryRegionResults(input.value);
}

function updateDeliveryRegionSearch(query) {
    const selected = checkoutData.deliveryRegion;
    if (selected && normalizeSearchText(query) !== normalizeSearchText(selected.name)) {
        checkoutData.deliveryRegion = null;
        resetRouteCalculation();
        const selectedEl = document.getElementById('delivery-region-selected');
        if (selectedEl) selectedEl.classList.add('hidden');
    }
    renderDeliveryRegionResults(query);
    refreshLocationRegionVerification();
    updateCheckoutForm();
}

function selectDeliveryRegion(regionId) {
    let region = TAXAS_ENTREGA.find(item => item.id === regionId);
    if (!region) return;

    if (region.id === 'cidade' && checkoutData.locationReverseResult) {
        const verification = compareLocationWithSelectedRegion(checkoutData.locationReverseResult);
        const knownRegion = verification.status === 'outside-area' ? null : findKnownDeliveryRegion(checkoutData.locationReverseResult);
        if (knownRegion) region = knownRegion;
    }

    checkoutData.deliveryRegion = region;
    resetRouteCalculation();
    refreshLocationRegionVerification();

    const input = document.getElementById('delivery-region-search');
    if (input) input.value = region.name;

    const results = document.getElementById('delivery-region-results');
    if (results) results.classList.add('hidden');

    updateDeliveryRegionSelectedDisplay();
    updateCheckoutForm();

    if (region.id === 'cidade') {
        calculateRouteDeliveryFee();
    }
}

function clearDeliveryRegion() {
    checkoutData.deliveryRegion = null;
    resetRouteCalculation();

    const input = document.getElementById('delivery-region-search');
    if (input) {
        input.value = '';
        input.focus();
    }

    const selected = document.getElementById('delivery-region-selected');
    if (selected) selected.classList.add('hidden');

    renderDeliveryRegionResults('');
    updateCheckoutForm();
    refreshLocationRegionVerification();
}

// ==========================================
// 5. RENDERIZAÇÃO DE UI
// ==========================================

// --- RENDERIZAR TABS DE CATEGORIA ---
const CATEGORY_NAV = [
    { id: 'combos', label: 'Combos', icon: 'combos.webp', target: 'combos', includes: ['combos'] },
    { id: 'pizzas', label: 'Pizzas', icon: 'pizza2.webp', target: 'salgadas', includes: ['salgadas', 'especiais', 'doces'] },
    { id: 'meio-a-meio', label: 'Meio a Meio', icon: 'meioameio.webp', target: 'meio-a-meio', includes: ['meio-a-meio'] },
    { id: 'lanches', label: 'Lanches', icon: 'lanche.webp', target: 'lanches', includes: ['lanches', 'lanches_artesanais'] },
    { id: 'porcoes', label: 'Porções', icon: 'fritas.webp', target: 'porcoes_inteira', includes: ['porcoes_inteira', 'porcoes_meia'] },
    { id: 'esfihas', label: 'Esfihas', icon: 'esfiha.webp', target: 'esfihas_sal', includes: ['esfihas_sal', 'esfihas_doces'] },
    { id: 'bebidas', label: 'Bebidas', icon: 'bebidas.webp', target: 'bebidas', includes: ['bebidas'] }
];

const renderCategoryButtons = () => {
    const container = document.getElementById('categories-bar-scrolling');
    container.innerHTML = CATEGORY_NAV.map((cat, index) => `
        <button class="category-tab ${index === 0 ? 'active' : ''}"
            data-category="${cat.id}"
            onclick="scrollToCategory('${cat.target}')">
            <span class="category-icon-wrap">
                <img class="category-icon" src="assets/category-icons/${cat.icon}" alt="" aria-hidden="true" width="128" height="128" decoding="async">
            </span>
            <span class="category-label">${cat.label}</span>
        </button>
    `).join('');
};

function scrollToCategory(id) {
    const el = document.getElementById(`category-${id}`);
    if (el) {
        const headerHeight = 64;
        const barHeight = 54;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - (headerHeight + barHeight - 20);

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
}

function scrollToHero() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function scrollToFooter() {
    const footer = document.getElementById('contato');
    if (footer) {
        footer.scrollIntoView({ behavior: 'smooth' });
    }
}

// --- RENDERIZAR CARDS ---
// --- RENDERIZAR CARDS COMPACTOS ---
const getCardImageSrc = (src) => {
    if (!src || !src.startsWith('assets/')) return src;
    if (src.toLowerCase().endsWith('.jpg')) return src;
    const relativePath = src.slice('assets/'.length);
    if (relativePath.includes('/')) return src;
    return `assets/thumbs/${relativePath}`;
};

const getModalImageSrc = (src) => {
    if (!src || !src.startsWith('assets/')) return src;
    if (src.toLowerCase().endsWith('.jpg')) return src;
    const relativePath = src.slice('assets/'.length);
    if (relativePath.includes('/')) return src;
    return `assets/modal/${relativePath}`;
};

const renderPizzaCard = (pizza) => {
    const card = document.createElement('div');
    card.className = "flex items-center gap-4 p-4 bg-white border border-red-100 rounded-3xl shadow-sm hover:shadow-md hover:border-red-200 transition-[transform,box-shadow,border-color] duration-300 cursor-pointer group relative z-10 overflow-hidden";
    card.onclick = () => openProductModal(pizza);

    const minPrice = Math.min(...Object.values(pizza.prices));
    const showPromo = isPromoPizza(pizza) && isPromoDay();
    const promoActive = showPromo;
    const promoRegularPrice = showPromo ? pizza.prices[PROMO_PIZZA_SIZE] : null;

    card.innerHTML = `
        ${showPromo ? `
            <div class="promo-pizza-ribbon-wrapper" aria-hidden="true">
                <div class="promo-pizza-ribbon">TER-QUA-QUI</div>
            </div>
        ` : ''}
        <div class="flex-1 min-w-0">
            <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-red-600 transition-colors uppercase truncate">${pizza.name}</h3>
            <p class="text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed pr-2">${pizza.desc}</p>
            <div class="flex items-baseline gap-2">
                ${promoActive ? `
                    <span class="promo-pizza-original-price">${formatCurrency(promoRegularPrice)}</span>
                    <span class="promo-pizza-sale-price">${formatCurrency(PROMO_PIZZA_PRICE)}</span>
                ` : `
                    <span class="text-xs font-bold text-gray-400 uppercase tracking-tighter">${showPromo ? 'A partir de' : 'A partir de'}</span>
                    <span class="text-base font-bold text-red-600">${formatCurrency(minPrice)}</span>
                `}
            </div>
        </div>
        <div class="pizza-img-container">
            <img src="${getCardImageSrc(pizza.img)}" alt="${pizza.name}" width="100" height="100" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                 onerror="this.src='assets/thumbs/logosemfundo.webp'">
        </div>
    `;
    return card;
};

const renderDrinkCard = (drink) => {
    const card = document.createElement('div');
    card.className = "flex items-center gap-4 p-4 bg-white border border-red-100 rounded-3xl shadow-sm hover:shadow-md hover:border-red-200 transition-[transform,box-shadow,border-color] duration-300 cursor-pointer group relative z-10";
    card.onclick = () => openProductModal(drink);

    const hasVariations = drink.prices && typeof drink.prices === 'object';
    const minPrice = hasVariations ? Math.min(...Object.values(drink.prices)) : drink.price;

    card.innerHTML = `
        <div class="flex-1 min-w-0">
            <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-red-600 transition-colors uppercase truncate">${drink.name}</h3>
            <p class="text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed pr-2">${drink.desc}</p>
            <div class="flex items-center gap-2">
                ${hasVariations ? '<span class="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">A partir de</span>' : ''}
                <span class="text-base font-bold text-red-600">${formatCurrency(minPrice)}</span>
            </div>
        </div>
        <div class="pizza-img-container">
            <img src="${getCardImageSrc(drink.img)}" alt="${drink.name}" width="100" height="100" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                 onerror="this.src='assets/thumbs/logosemfundo.webp'">
        </div>
    `;
    return card;
};

const renderComboCard = (combo) => {
    const card = document.createElement('div');
    card.className = "flex items-center gap-4 p-4 bg-red-50/20 border-2 border-red-200 rounded-3xl shadow-sm hover:shadow-md hover:border-red-500 transition-[transform,box-shadow,border-color] duration-300 cursor-pointer group relative z-10";
    card.onclick = () => {
        if (combo.id === 141) {
            openEsfihaComboModal(combo);
            return;
        }
        openComboModal(combo);
    };

    const itemsHtml = combo.itens.map(item => `
        <li class="flex items-start gap-1.5 text-xs text-gray-600 font-medium">
            <svg class="w-3.5 h-3.5 text-red-500 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12l4 4L19 6"></path></svg>
            <span class="leading-tight">${item}</span>
        </li>
    `).join('');

    card.innerHTML = `
        <div class="flex-1 min-w-0">
            <div class="mb-2">
                <span class="bg-red-600 text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide inline-block">${combo.badge}</span>
            </div>
            <h3 class="text-base sm:text-lg font-bold text-gray-900 mb-1 group-hover:text-red-600 transition-colors uppercase truncate">${combo.name}</h3>
            <p class="text-xs sm:text-sm text-gray-500 line-clamp-2 mb-3 leading-relaxed pr-2">${combo.desc}</p>
            <ul class="mb-4 space-y-1.5">
                ${itemsHtml}
            </ul>
            <div class="flex flex-col gap-1">
                <div class="flex items-center gap-2">
                    <span class="text-lg sm:text-xl font-bold text-red-600">${formatCurrency(combo.price)}</span>
                </div>
                <span class="text-[10px] sm:text-xs text-gray-400 leading-tight">${combo.obs}</span>
            </div>
        </div>
        <div class="pizza-img-container shadow-inner">
            <img src="${getCardImageSrc(combo.img)}" alt="${combo.name}" width="100" height="100" loading="lazy" decoding="async" class="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                 onerror="this.src='assets/thumbs/logosemfundo.webp'">
        </div>
    `;
    return card;
};


// ==========================================
// 5.0 LÓGICA DO COMBO DE 10 ESFIHAS
// ==========================================

let currentEsfihaCombo = null;
let esfihaComboCounts = {};

function getEsfihaComboVariants() {
    const items = [...ESFIHAS_SALGADAS, ...ESFIHAS_DOCES]
        .filter(item => item.id !== 141 && item.id !== 149);

    return items.flatMap(item => {
        if (item.id === 142) {
            return [
                {
                    key: "142-granulado",
                    id: item.id,
                    category: item.category,
                    name: "CHOCOLATE C/ GRANULADO",
                    desc: "Chocolate com granulado.",
                    img: item.img,
                    choice: "Granulado"
                },
                {
                    key: "142-confete",
                    id: item.id,
                    category: item.category,
                    name: "CHOCOLATE C/ CONFETE",
                    desc: "Chocolate com confete.",
                    img: item.img,
                    choice: "Confete"
                }
            ];
        }

        return [{
            key: String(item.id),
            id: item.id,
            category: item.category,
            name: item.name,
            desc: item.desc,
            img: item.img,
            choice: null
        }];
    });
}

function getEsfihaComboTotalSelected() {
    return Object.values(esfihaComboCounts).reduce((total, quantity) => total + quantity, 0);
}

function openEsfihaComboModal(combo) {
    if (!combo || combo.id !== 141) return;

    currentEsfihaCombo = combo;
    esfihaComboCounts = {};

    const modal = document.getElementById('esfiha-combo-modal');
    const image = document.getElementById('esfiha-combo-modal-img');
    const badge = document.getElementById('esfiha-combo-modal-badge');
    const name = document.getElementById('esfiha-combo-modal-name');

    if (!modal) return;

    image.src = combo.img;
    image.alt = combo.name;
    image.onerror = () => {
        image.src = 'assets/thumbs/logosemfundo.webp';
    };

    badge.textContent = '10 esfihas doces e/ou salgadas';
    name.textContent = combo.name;
    const priceDisplay = document.getElementById('esfiha-combo-modal-price');
    if (priceDisplay) priceDisplay.textContent = formatCurrency(ESFIHA_COMBO_PRICE);

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('modal-open');

    renderEsfihaCombo();
}

function closeEsfihaComboModal() {
    const modal = document.getElementById('esfiha-combo-modal');
    if (!modal) return;

    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('modal-open');
    currentEsfihaCombo = null;
    esfihaComboCounts = {};
}

function changeEsfihaComboQty(index, delta) {
    if (!currentEsfihaCombo) return;

    const variants = getEsfihaComboVariants();
    const variant = variants[index];
    if (!variant) return;

    const current = esfihaComboCounts[variant.key] || 0;
    const total = getEsfihaComboTotalSelected();

    if (delta > 0 && total >= 10) return;

    const next = Math.max(0, current + delta);
    if (next === 0) {
        delete esfihaComboCounts[variant.key];
    } else {
        esfihaComboCounts[variant.key] = next;
    }

    renderEsfihaCombo();
}

function renderEsfihaCombo() {
    if (!currentEsfihaCombo) return;

    const content = document.getElementById('esfiha-combo-modal-content');
    const summaryList = document.getElementById('esfiha-combo-summary-list');
    const countDisplay = document.getElementById('esfiha-combo-count');
    const addBtn = document.getElementById('esfiha-combo-add-btn');
    const variants = getEsfihaComboVariants();
    const total = getEsfihaComboTotalSelected();

    if (!content || !summaryList || !countDisplay || !addBtn) return;

    content.innerHTML = `
        <div class="mb-4 text-center">
            <h3 class="text-base sm:text-lg font-bold text-gray-900">Escolha suas 10 esfihas doces e/ou salgadas</h3>
            <p class="mt-1 text-xs sm:text-sm text-gray-500">Misture sabores doces e salgados como preferir. Você precisa escolher exatamente 10.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${variants.map((variant, index) => {
                const quantity = esfihaComboCounts[variant.key] || 0;
                const selected = quantity > 0;

                return `
                    <div class="esfiha-choice-card ${selected ? 'selected' : ''}">
                        <div class="esfiha-choice-image">
                            <img src="${variant.img}" alt="${variant.name}" loading="lazy" decoding="async" class="w-full h-full object-cover"
                                onerror="this.src='assets/thumbs/logosemfundo.webp'">
                        </div>

                        <div class="esfiha-choice-info">
                            <div class="min-w-0 flex-1">
                                <span class="mb-0.5 text-[9px] font-bold uppercase tracking-wider ${variant.category === "Esfihas Doces" ? "text-pink-600" : "text-gray-500"}">${variant.category}</span>
                                <span class="esfiha-choice-name">${variant.name}</span>
                                <span class="esfiha-choice-desc">${variant.desc}</span>
                            </div>

                            <div class="esfiha-choice-controls">
                                <button type="button" class="esfiha-qty-btn" data-esfiha-index="${index}" data-esfiha-delta="-1"
                                    ${quantity === 0 ? 'disabled' : ''} aria-label="Remover uma ${variant.name}">
                                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
                                        <path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                                    </svg>
                                </button>
                                <span class="esfiha-qty-value">${quantity}</span>
                                <button type="button" class="esfiha-qty-btn esfiha-qty-add" data-esfiha-index="${index}" data-esfiha-delta="1"
                                    ${total >= 10 ? 'disabled' : ''} aria-label="Adicionar uma ${variant.name}">
                                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
                                        <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;

    content.onclick = event => {
        const button = event.target.closest('[data-esfiha-index]');
        if (!button || !content.contains(button)) return;
        changeEsfihaComboQty(Number(button.dataset.esfihaIndex), Number(button.dataset.esfihaDelta));
    };

    countDisplay.textContent = `${total} / 10`;

    const selectedVariants = variants.filter(variant => (esfihaComboCounts[variant.key] || 0) > 0);
    summaryList.innerHTML = selectedVariants.length
        ? selectedVariants.map(variant => `
            <div class="flex items-center justify-between gap-3">
                <span class="min-w-0 truncate">${esfihaComboCounts[variant.key]}x ${variant.name}</span>
            </div>
        `).join('')
        : '<span class="text-orange-400">Escolha suas 10 esfihas.</span>';

    addBtn.disabled = total !== 10;

    if (window.lucide) {
        lucide.createIcons({
            root: document.getElementById('esfiha-combo-modal')
        });
    }
}

function addEsfihaComboToCart() {
    if (!currentEsfihaCombo || currentEsfihaCombo.id !== 141) return;

    const variants = getEsfihaComboVariants(currentEsfihaCombo.id === 149);
    const total = getEsfihaComboTotalSelected();

    if (total !== 10) {
        showToast('Escolha exatamente 10 esfihas.');
        return;
    }

    const details = variants
        .filter(variant => (esfihaComboCounts[variant.key] || 0) > 0)
        .map(variant => `• ${esfihaComboCounts[variant.key]}x ${variant.name}`)
        .join(String.fromCharCode(10));

    const item = {
        name: currentEsfihaCombo.name,
        price: ESFIHA_COMBO_PRICE,
        details,
        type: 'combo',
        isCombo: true
    };

    addToCart(item);
    closeEsfihaComboModal();
}

// --- LÓGICA DO MODAL DE PRODUTO ---

let currentModalItem = null;
let currentModalSize = 'M';
let currentModalChoice = null;

// --- LÓGICA MEIO A MEIO ---
let halfPizzaState = {
    size: 'G',
    flavor1: null,
    flavor2: null,
    border: 'sem_borda'
};

function openHalfModal() {
    const modal = document.getElementById('half-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('modal-open');

    // Reset State
    halfPizzaState = { size: 'G', flavor1: null, flavor2: null, border: 'sem_borda' };

    renderHalfFlavors();
    renderHalfBorders();
    setHalfSize('G');
    updateHalfPrice();

    if (window.lucide) {
        lucide.createIcons({
            root: document.getElementById('half-modal')
        });
    }
}

function closeHalfModal() {
    const modal = document.getElementById('half-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('modal-open');
}

function renderHalfFlavors() {
    const grid = document.getElementById('half-flavors-grid');
    if (!grid) return;

    grid.innerHTML = ALL_PIZZA_FLAVORS.map(pizza => {
        const isSelected1 = halfPizzaState.flavor1 && halfPizzaState.flavor1.id === pizza.id;
        const isSelected2 = halfPizzaState.flavor2 && halfPizzaState.flavor2.id === pizza.id;
        const isSelected = isSelected1 || isSelected2;
        const selectionIndex = isSelected1 ? 0 : (isSelected2 ? 1 : -1);
        const overlayText = selectionIndex === 0 ? '1º SABOR' : '2º SABOR';

        return `
            <button type="button" onclick="selectFlavor(${pizza.id})" id="flavor-card-${pizza.id}"
                class="flavor-card ${isSelected ? (selectionIndex === 0 ? 'selected-1' : 'selected-2') : ''} border rounded-xl overflow-hidden cursor-pointer text-left transition-all">
                <div class="flavor-card-img-container h-24 sm:h-28 w-full bg-gray-50 overflow-hidden relative">
                    <img src="${getModalImageSrc(pizza.img)}" alt="${pizza.name}" width="700" height="700" loading="lazy" decoding="async" class="flavor-card-img w-full h-full object-cover" onerror="this.src='assets/modal/logosemfundo.webp'">
                </div>
                <div class="flavor-card-body p-3 relative">
                    <div class="flavor-card-content">
                        <span class="flavor-card-name text-sm font-bold text-gray-800 line-clamp-1 block uppercase">${pizza.name}</span>
                        <span class="flavor-card-desc text-xs text-gray-500 line-clamp-2 block mt-1 leading-snug">${pizza.desc}</span>
                    </div>
                    <!-- Bottom-up selection overlay (tarja) -->
                    <div class="flavor-card-selection-overlay ${isSelected ? 'active' : ''} ${selectionIndex === 0 ? 'selected-1' : 'selected-2'}">
                        <span class="text-xs font-bold text-white">
                            ${overlayText}
                        </span>
                    </div>
                </div>
            </button>
        `;
    }).join('');

    // Re-aplicar seleções visuais se existirem
    syncHalfVisuals();
}

function syncHalfVisuals() {
    document.querySelectorAll('.flavor-card').forEach(c => {
        c.classList.remove('selected-1', 'selected-2');
        const overlay = c.querySelector('.flavor-card-selection-overlay');
        if (overlay) {
            overlay.classList.remove('active', 'selected-1', 'selected-2');
        }
    });

    if (halfPizzaState.flavor1) {
        const el = document.getElementById(`flavor-card-${halfPizzaState.flavor1.id}`);
        if (el) {
            el.classList.add('selected-1');
            const overlay = el.querySelector('.flavor-card-selection-overlay');
            if (overlay) {
                overlay.classList.add('active', 'selected-1');
                const span = overlay.querySelector('span');
                if (span) span.textContent = '1º SABOR';
            }
        }
    }
    if (halfPizzaState.flavor2) {
        const el = document.getElementById(`flavor-card-${halfPizzaState.flavor2.id}`);
        if (el) {
            el.classList.add('selected-2');
            const overlay = el.querySelector('.flavor-card-selection-overlay');
            if (overlay) {
                overlay.classList.add('active', 'selected-2');
                const span = overlay.querySelector('span');
                if (span) span.textContent = '2º SABOR';
            }
        }
    }
}

function renderHalfBorders() {
    const select = document.getElementById('half-border-select');
    if (!select) return;

    select.innerHTML = BORDAS.map(b => `
        <option value="${b.id}">${b.name}${b.prices[halfPizzaState.size] > 0 ? ` (+ ${formatCurrency(b.prices[halfPizzaState.size])})` : ''}</option>
    `).join('');

    select.value = halfPizzaState.border;
}

function setHalfSize(s) {
    halfPizzaState.size = s;
    document.querySelectorAll('.half-size-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById(`half-size-${s}`);
    if (btn) btn.classList.add('active');

    // Atualizar opções de borda (preços mudam por tamanho)
    renderHalfBorders();
    updateHalfPrice();
}

function setHalfBorder(id) {
    halfPizzaState.border = id;
    updateHalfPrice();
}

function selectFlavor(id) {
    const pizza = ALL_PIZZA_FLAVORS.find(p => p.id === id);
    if (!pizza) return;

    // Lógica de Seleção Inteligente
    if (halfPizzaState.flavor1 && halfPizzaState.flavor1.id === id) {
        // Desmarcar Sabor 1
        halfPizzaState.flavor1 = null;
    } else if (halfPizzaState.flavor2 && halfPizzaState.flavor2.id === id) {
        // Desmarcar Sabor 2
        halfPizzaState.flavor2 = null;
    } else if (!halfPizzaState.flavor1) {
        // Preencher Slot 1
        halfPizzaState.flavor1 = pizza;
    } else if (!halfPizzaState.flavor2) {
        // Preencher Slot 2
        halfPizzaState.flavor2 = pizza;
    } else {
        // Ambos cheios? Substitui o 2º
        halfPizzaState.flavor2 = pizza;
    }

    syncHalfVisuals();
    updateHalfPrice();
}

function updateHalfPrice() {
    let total = 0;
    const summary = document.getElementById('half-selection-summary');
    const addBtn = document.getElementById('half-add-btn');

    if (halfPizzaState.flavor1 && halfPizzaState.flavor2) {
        const p1 = halfPizzaState.flavor1.prices[halfPizzaState.size];
        const p2 = halfPizzaState.flavor2.prices[halfPizzaState.size];
        total = Math.max(p1, p2);

        const bordaObj = BORDAS.find(b => b.id === halfPizzaState.border);
        if (bordaObj) total += (bordaObj.prices[halfPizzaState.size] || 0);

        summary.textContent = `${halfPizzaState.flavor1.name} + ${halfPizzaState.flavor2.name}`;
        summary.classList.remove('text-slate-400');
        summary.classList.add('text-slate-800');
        if (addBtn) addBtn.disabled = false;
    } else {
        let text = "Nenhum sabor selecionado";
        if (halfPizzaState.flavor1) text = `Escolha o 2º sabor... (${halfPizzaState.flavor1.name})`;
        else if (halfPizzaState.flavor2) text = `Escolha o 1º sabor... (${halfPizzaState.flavor2.name})`;

        summary.textContent = text;
        summary.classList.add('text-slate-400');
        summary.classList.remove('text-slate-800');
        if (addBtn) addBtn.disabled = true;
    }

    const priceDisplay = document.getElementById('half-price-display');
    if (priceDisplay) priceDisplay.textContent = formatCurrency(total);
}

function addHalfToCart() {
    if (!halfPizzaState.flavor1 || !halfPizzaState.flavor2) return;

    const p1 = halfPizzaState.flavor1.prices[halfPizzaState.size];
    const p2 = halfPizzaState.flavor2.prices[halfPizzaState.size];
    const basePrice = Math.max(p1, p2);
    const bordaObj = BORDAS.find(b => b.id === halfPizzaState.border);
    const bordaPrice = bordaObj ? (bordaObj.prices[halfPizzaState.size] || 0) : 0;
    const total = basePrice + bordaPrice;

    const sizeName = halfPizzaState.size === 'M' ? 'Média' : 'Grande';
    const borderDisplay = bordaObj && bordaObj.id !== 'sem_borda' ? `Borda de ${bordaObj.name}` : 'Sem Borda';

    const item = {
        name: `Meio a Meio (${halfPizzaState.flavor1.name} / ${halfPizzaState.flavor2.name})`,
        price: total,
        size: halfPizzaState.size,
        border: borderDisplay,
        isHalf: true,
        details: `Tam: ${sizeName} • ${borderDisplay}`,
        type: 'pizza'
    };

    addToCart(item);
    closeHalfModal();
    // showToast removido pois o addToCart já chama
}


// ==========================================
// 5.1 LÓGICA DO MODAL DE COMBOS
// ==========================================

let currentCombo = null;
let comboStep = 1; // 1: Detalhes, 2: Sabores Salgados, 3: Sabores Doces (para Perfeito)
let comboSelections = {
    flavors: [], // ids de pizzas salgadas
    sweetFlavor: null, // id de pizza doce
    border: null, // catupiry, cheddar, chocolate ou mussarela
    customIngredients: [] // ingredientes da pizza personalizada do Combo Casal
};

const COMBO_CUSTOM_PIZZA_ID = 47;
const COMBO_CUSTOM_INGREDIENTS = [
    { id: 'bacon', name: 'Bacon' },
    { id: 'calabresa', name: 'Calabresa' },
    { id: 'frango', name: 'Frango' },
    { id: 'presunto', name: 'Presunto' },
    { id: 'lombo', name: 'Lombo' },
    { id: 'atum', name: 'Atum' },
    { id: 'pepperoni', name: 'Pepperoni' },
    { id: 'carne-seca', name: 'Carne seca' },
    { id: 'catupiry', name: 'Catupiry' },
    { id: 'cheddar', name: 'Cheddar' },
    { id: 'palmito', name: 'Palmito' },
    { id: 'champignon', name: 'Champignon' },
    { id: 'milho', name: 'Milho' },
    { id: 'tomate', name: 'Tomate' },
    { id: 'cebola', name: 'Cebola' },
    { id: 'azeitona', name: 'Azeitona' },
    { id: 'ovo', name: 'Ovo' },
    { id: 'brocolis', name: 'Brócolis' },
    { id: 'provolone', name: 'Provolone' },
    { id: 'parmesao', name: 'Parmesão' },
    { id: 'gorgonzola', name: 'Gorgonzola' },
    { id: 'cream-cheese', name: 'Cream cheese' },
    { id: 'alho-frito', name: 'Alho frito' },
    { id: 'oregano', name: 'Orégano' },
    { id: 'abacaxi', name: 'Abacaxi' },
    { id: 'ervilha', name: 'Ervilha' },
    { id: 'batata-palha', name: 'Batata palha' },
    { id: 'batata-frita', name: 'Batata frita' },
    { id: 'doritos', name: 'Doritos' },
    { id: 'ruffles', name: 'Ruffles' },
    { id: 'manjericao', name: 'Manjericão' }
];

const COMBO_BORDER_SIZES = {
    individual: 'M',
    casal: 'M',
    familia: 'G',
    perfeito: 'G'
};
const COMBO_BORDER_IMAGES = {
    catupiry: 'assets/catupiry.webp',
    cheddar: 'assets/cheddar.webp',
    chocolate: 'assets/chocolate.webp',
    mussarela: 'assets/catupiry.webp'
};

function getComboBorderPrice() {
    const border = BORDAS.find(item => item.id === comboSelections.border);
    const size = COMBO_BORDER_SIZES[currentCombo.id];
    return border && size ? border.prices[size] : 0;
}

function getComboBorder() {
    return BORDAS.find(item => item.id === comboSelections.border);
}

function updateComboPrice() {
    const priceDisplay = document.getElementById('combo-modal-price');
    if (priceDisplay && currentCombo) {
        priceDisplay.textContent = formatCurrency(currentCombo.price + getComboBorderPrice());
    }
}

function openComboModal(combo) {
    currentCombo = combo;
    comboStep = 1;
    comboSelections = { flavors: [], sweetFlavor: null, border: 'sem_borda', drink: combo.id === 'casal' ? 'guaraná' : null, customIngredients: [] };

    document.getElementById('combo-modal').classList.remove('hidden');
    document.getElementById('combo-modal').classList.add('flex');
    document.body.classList.add('modal-open');

    renderComboStep();
}

function closeComboModal() {
    document.getElementById('combo-modal').classList.add('hidden');
    document.getElementById('combo-modal').classList.remove('flex');
    document.body.classList.remove('modal-open');
    currentCombo = null;
}

function renderComboStep() {
    const content = document.getElementById('combo-modal-content');
    const backBtn = document.getElementById('combo-back-btn');
    const nextBtn = document.getElementById('combo-next-btn');
    const nextText = document.getElementById('combo-next-text');
    const nextIcon = document.getElementById('combo-next-icon');
    const summaryContainer = document.getElementById('combo-selection-summary-container');
    const priceDisplay = document.getElementById('combo-modal-price');

    content.onclick = event => {
        const ingredientButton = event.target.closest('[data-combo-ingredient]');
        if (ingredientButton && content.contains(ingredientButton)) {
            toggleComboCustomIngredient(ingredientButton.dataset.comboIngredient);
            return;
        }

        const flavorCard = event.target.closest('.flavor-card');
        if (!flavorCard || !content.contains(flavorCard)) return;
        selectComboFlavor(Number(flavorCard.dataset.flavorId), flavorCard.dataset.sweet === 'true');
    };

    updateComboPrice();

    if (currentCombo.directAdd) {
        backBtn.classList.add('hidden');
        summaryContainer.classList.add('hidden');
        nextText.textContent = "Adicionar ao carrinho";
        nextIcon.setAttribute('data-lucide', 'shopping-cart');
        nextBtn.disabled = false;

        const itemsHtml = currentCombo.itens.map(item => `
            <div class="flex items-center gap-3 bg-white p-3.5 sm:p-4 rounded-xl border border-gray-900">
                <i data-lucide="check-circle" class="w-5 h-5 text-red-600 shrink-0 stroke-[2]"></i>
                <span class="text-sm font-bold text-gray-900">${item}</span>
            </div>
        `).join('');

        content.innerHTML = `
            <div class="animate-in fade-in duration-200">
                <div class="relative h-56 sm:h-60 w-full bg-gray-100 overflow-hidden shrink-0">
                    <img src="${currentCombo.img}" alt="${currentCombo.name}" class="w-full h-full object-cover" onerror="this.src='assets/thumbs/logosemfundo.webp'">
                </div>
                <div class="px-6 py-5 sm:px-7 sm:py-6 space-y-4">
                    <div>
                        <h3 class="text-xl sm:text-2xl font-bold text-gray-900 tracking-wide font-serif mb-2 uppercase">${currentCombo.name}</h3>
                        <p class="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal whitespace-pre-line">${currentCombo.desc}</p>
                    </div>
                    <div>
                        <span class="text-xs font-normal text-gray-700 uppercase tracking-wider block mb-3">O QUE ESTÁ INCLUSO?</span>
                        <div class="space-y-2.5">${itemsHtml}</div>
                    </div>
                    <p class="text-xs text-gray-500 leading-relaxed">${currentCombo.details}</p>
                </div>
            </div>
        `;
    } else if (comboStep === 1) {
        backBtn.classList.add('hidden');
        nextText.textContent = "Escolher sabor";
        nextIcon.setAttribute('data-lucide', 'arrow-right');
        summaryContainer.classList.add('hidden');
        nextBtn.disabled = false;

        const itemsHtml = currentCombo.itens.map(item => `
            <div class="flex items-center gap-3 bg-white p-3.5 sm:p-4 rounded-xl border border-gray-900 shadow-none">
                <i data-lucide="check-circle" class="w-5 h-5 text-gray-900 shrink-0 stroke-[2]"></i>
                <span class="text-sm font-bold text-gray-900">${item}</span>
            </div>
        `).join('');

        content.innerHTML = `
            <div class="animate-in fade-in duration-200">
                <div class="relative h-56 sm:h-60 w-full bg-gray-100 overflow-hidden shrink-0">
                    <img src="${currentCombo.img}" alt="${currentCombo.name}" class="w-full h-full object-cover" onerror="this.src='assets/thumbs/logosemfundo.webp'">
                </div>

                <div class="px-6 py-5 sm:px-7 sm:py-6 space-y-4">
                    <div>
                        <h3 class="text-xl sm:text-2xl font-bold text-gray-900 tracking-wide font-serif mb-2 uppercase">${currentCombo.name}</h3>
                        <p class="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal whitespace-pre-line">${currentCombo.desc}</p>
                    </div>

                    <div>
                        <span class="text-xs font-normal text-gray-700 uppercase tracking-wider block mb-3">O QUE ESTÁ INCLUSO?</span>
                        <div class="space-y-2.5">
                            ${itemsHtml}
                        </div>
                    </div>

                    ${currentCombo.obs ? `
                        <div class="pt-1">
                            <p class="text-[11px] text-gray-400 italic">${currentCombo.obs}</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    } else if (comboStep === 5 && currentCombo.id === 'casal') {
        backBtn.classList.remove('hidden');
        summaryContainer.classList.remove('hidden');
        nextText.textContent = "Escolher borda";
        nextIcon.setAttribute('data-lucide', 'arrow-right');

        content.innerHTML = '<div class="animate-in fade-in slide-in-from-right-4 duration-300 p-4 sm:p-6">' +
            '<div class="text-center mb-5">' +
                '<div class="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600"><i data-lucide="chef-hat" class="h-6 w-6"></i></div>' +
                '<p class="text-[10px] font-bold uppercase tracking-widest text-red-600 mb-1">Personalização da pizza</p>' +
                '<h4 class="text-lg sm:text-xl font-bold uppercase tracking-tight text-gray-900 font-serif">Monte sua pizza</h4>' +
                '<p class="mt-1 text-xs sm:text-sm leading-relaxed text-gray-500">Escolha de 1 a 5 ingredientes para a sua pizza de 25 cm.</p>' +
            '</div>' +
            '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' +
                COMBO_CUSTOM_INGREDIENTS.map(ingredient => {
                    const isSelected = comboSelections.customIngredients.includes(ingredient.id);
                    const selectedClass = isSelected
                        ? 'border-red-500 bg-red-600 text-white shadow-sm'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-red-300';
                    return '<button type="button" data-combo-ingredient="' + ingredient.id + '" aria-pressed="' + isSelected + '" class="min-h-11 rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-semibold text-left transition-colors ' + selectedClass + '">' +
                        '<span class="inline-flex min-w-4 mr-1">' + (isSelected ? '✓' : '+') + '</span>' + ingredient.name + '</button>';
                }).join('') +
            '</div>' +
            '<div class="mt-4 rounded-xl bg-gray-50 border border-gray-100 px-4 py-3 flex items-center justify-between gap-3">' +
                '<span class="text-xs font-semibold text-gray-600">Ingredientes selecionados</span>' +
                '<span class="text-sm font-bold ' + (comboSelections.customIngredients.length > 0 ? 'text-red-600' : 'text-gray-500') + '">' + comboSelections.customIngredients.length + ' / 5</span>' +
            '</div>' +
            (comboSelections.customIngredients.length === 0
                ? '<p class="mt-3 text-center text-xs font-medium text-red-600">Selecione pelo menos 1 ingrediente para continuar.</p>'
                : '<p class="mt-3 text-center text-xs text-gray-500">Você pode escolher até 5 ingredientes. A seleção não altera o preço do combo.</p>') +
        '</div>';

        nextBtn.disabled = comboSelections.customIngredients.length === 0;
        updateComboSummary();
        updateComboPrice();
    } else if (comboStep === 4) {
        backBtn.classList.remove('hidden');
        summaryContainer.classList.remove('hidden');
        nextText.textContent = "Adicionar ao pedido";
        nextIcon.setAttribute('data-lucide', 'shopping-cart');
        nextBtn.disabled = false;

        const comboBorderSize = COMBO_BORDER_SIZES[currentCombo.id];
        content.innerHTML = `
            <div class="animate-in fade-in slide-in-from-right-4 duration-300 p-5 sm:p-6">
                <div class="text-center mb-5">
                    <div class="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                        <i data-lucide="pizza" class="h-6 w-6"></i>
                    </div>
                    <h4 class="text-lg sm:text-xl font-bold uppercase tracking-tight text-gray-900 font-serif">Personalize sua pizza</h4>
                    <p class="mt-1 text-xs sm:text-sm leading-relaxed text-gray-500">Escolha uma borda recheada para deixar seu combo ainda mais especial.</p>
                </div>
                <div class="rounded-2xl border border-red-100 bg-red-50/50 p-4 sm:p-5 shadow-sm">
                    <p class="mb-3 text-center text-xs font-bold uppercase tracking-wider text-red-700">Borda recheada (opcional)</p>
                    <div class="space-y-2.5">
                        ${BORDAS.map(border => {
                            const isSelected = comboSelections.border === border.id;
                            const priceLabel = `+ ${formatCurrency(border.prices[comboBorderSize])}`;
                            const image = COMBO_BORDER_IMAGES[border.id];
                            const borderName = border.id === 'sem_borda'
                                ? 'Sem borda'
                                : `Borda de ${border.name}`;

                            return `
                                <button type="button" data-combo-border="${border.id}" onclick="selectComboBorder('${border.id}')"
                                    class="flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border bg-white px-3.5 py-2.5 text-left transition-all cursor-pointer ${isSelected ? 'border-red-500 bg-red-50 shadow-sm' : 'border-gray-200 hover:border-red-300'}">
                                    <span class="flex min-w-0 flex-col">
                                        <span class="text-xs sm:text-sm font-bold text-gray-800">${borderName}</span>
                                        ${border.id !== 'sem_borda' ? `<span class="mt-0.5 text-[11px] font-bold text-red-600">${priceLabel}</span>` : ''}
                                    </span>
                                    ${image ? `<img src="${image}" alt="${border.name}" class="h-10 w-14 rounded-lg object-cover" loading="lazy">` : '<span class="flex h-10 w-14 items-center justify-center rounded-lg bg-gray-100 text-[10px] font-bold text-gray-400">Sem borda</span>'}
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;
        updateComboSummary();
        updateComboPrice();
    } else {
        // ETAPA DE SELEÇÃO DE SABOR
        backBtn.classList.remove('hidden');
        summaryContainer.classList.remove('hidden');

        let gridTitle = "";
        let flavorList = [];
        let isPerfeitoStep2 = currentCombo.id === 'perfeito' && comboStep === 3;

        if (isPerfeitoStep2) {
            gridTitle = "Escolha a pizza doce";
            flavorList = ALL_PIZZA_FLAVORS.filter(p => SWEET_SABORES.includes(p.id));
            nextText.textContent = "Adicionar";
            nextIcon.setAttribute('data-lucide', 'shopping-cart');
        } else {
            gridTitle = currentCombo.id === 'perfeito' ? "Escolha a pizza salgada" : "Escolha o sabor da pizza";
            flavorList = ALL_PIZZA_FLAVORS.filter(p => TRADITIONAL_SABORES.includes(p.id));

            nextText.textContent = currentCombo.id === 'casal' && comboSelections.flavors[0] === COMBO_CUSTOM_PIZZA_ID ? "Escolher ingredientes" : "Próximo";
            nextIcon.setAttribute('data-lucide', 'arrow-right');
        }

        const flavorsHtml = flavorList.map(pizza => {
                    const isSelected = isPerfeitoStep2
                        ? comboSelections.sweetFlavor === pizza.id
                        : comboSelections.flavors.includes(pizza.id);

                    const selectionIndex = comboSelections.flavors.indexOf(pizza.id);
                    const isFirstSelection = selectionIndex === 0;
                    const overlayText = (['casal', 'familia'].includes(currentCombo.id) || (currentCombo.id === 'perfeito' && !isPerfeitoStep2))
                        ? (isFirstSelection ? '1º SABOR' : '2º SABOR')
                        : 'Sabor Escolhido';

                    return `
                         <button type="button" data-flavor-id="${pizza.id}" data-sweet="${isPerfeitoStep2}"
                             class="flavor-card ${isSelected ? (selectionIndex === 0 ? 'selected-1' : 'selected-2') : ''} border rounded-xl overflow-hidden cursor-pointer text-left transition-all">
                            <div class="flavor-card-img-container h-24 sm:h-28 w-full bg-gray-50 overflow-hidden relative">
                                <img src="${getModalImageSrc(pizza.img)}" alt="${pizza.name}" width="700" height="700" loading="lazy" decoding="async" class="flavor-card-img w-full h-full object-cover" onerror="this.src='assets/modal/logosemfundo.webp'">
                            </div>
                            <div class="flavor-card-body p-3 relative">
                                <div class="flavor-card-content">
                                    <span class="flavor-card-name text-sm font-bold text-gray-800 line-clamp-1 block uppercase">${pizza.name}</span>
                                    <span class="flavor-card-desc text-xs text-gray-500 line-clamp-2 block mt-1 leading-snug">${pizza.desc}</span>
                                </div>
                                <!-- Bottom-up selection overlay -->
                                <div class="flavor-card-selection-overlay ${isSelected ? 'active' : ''} ${selectionIndex === 0 ? 'selected-1' : 'selected-2'}">
                                    <span class="text-xs font-bold text-white">
                                        ${overlayText}
                                    </span>
                                </div>
                            </div>
                        </button>
                    `;
                }).join('');

                let drinkHtml = "";
                const isCasal = currentCombo.id === 'casal';
                const isFamilia = currentCombo.id === 'familia';
                const isPerfeitoStep3 = currentCombo.id === 'perfeito' && comboStep === 3;

                if (isFamilia || isPerfeitoStep3) {
                    const drinkSize = (isFamilia || isPerfeitoStep3) ? '2L' : '1L';
                    const drinkLabel = (isFamilia || isPerfeitoStep3) ? '2 Litros' : '1 Litro';
                    drinkHtml = `
                        <div class="mt-5">
                            <label class="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 block text-center sm:text-left">ESCOLHA O REFRIGERANTE (${drinkSize})</label>
                            <div style="display: grid; grid-template-columns: ${isCasal ? '1fr' : '1fr 1fr'}; gap: 0.75rem;">
                                ${(isCasal ? ['Guaraná'] : ['Fanta', 'Guaraná']).map(d => {
                        const dId = d.toLowerCase();
                        const isSelected = comboSelections.drink === dId;
                        return `
                                        <button type="button" data-combo-drink="${dId}" onclick="selectComboDrink('${dId}')"
                                                class="p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center cursor-pointer
                                                ${isSelected ? 'border-red-500 bg-red-50 text-red-700 font-bold' : 'border-gray-200 text-gray-600 hover:border-red-200'}>
                                            <span class="text-xs sm:text-sm">${d}</span>
                                            <span class="text-[10px] opacity-60 font-normal mt-0.5">${drinkLabel}</span>
                                        </button>
                                    `;
                    }).join('')}
                            </div>
                        </div>
                    `;
                }

                content.innerHTML = `
                    <div class="animate-in fade-in duration-200 p-4 sm:p-6">
                        <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 text-center">${gridTitle}</h4>
                        <div class="grid grid-cols-1 gap-3">
                            ${flavorsHtml}
                        </div>
                        ${drinkHtml}
                    </div>
                `;
        updateComboSummary();
        updateComboPrice();
    }

    if (window.lucide) {
        lucide.createIcons({
            root: document.getElementById('combo-modal')
        });
    }
}


function nextComboStep() {
    if (currentCombo && currentCombo.directAdd) {
        addToCart({ name: currentCombo.name, price: currentCombo.price, details: currentCombo.details, type: 'combo', isCombo: true });
        closeComboModal();
        return;
    }
    if (comboStep === 1) {
        comboStep = 2;
        renderComboStep();
    } else if (comboStep === 2) {
        if (comboSelections.flavors.length === 0) return alert('Escolha o sabor da pizza!');
        if (currentCombo.id === 'casal' && comboSelections.flavors[0] === COMBO_CUSTOM_PIZZA_ID) {
            comboStep = 5;
            const comboContent = document.getElementById('combo-modal-content');
            if (comboContent) comboContent.scrollTop = 0;
            renderComboStep();
        } else if (currentCombo.id === 'individual' || currentCombo.id === 'casal') {
            comboStep = 4;
            renderComboStep();
        } else if (currentCombo.id === 'perfeito') {
            comboStep = 3;
            renderComboStep();
        } else {
            if (!comboSelections.drink) return alert('Escolha o refrigerante!');
            comboStep = 4;
            renderComboStep();
        }
    } else if (comboStep === 3) {
        if (currentCombo.id === 'perfeito' && (!comboSelections.sweetFlavor || !comboSelections.drink)) {
            return alert(!comboSelections.sweetFlavor ? 'Escolha a pizza doce!' : 'Escolha o refrigerante!');
        }
        comboStep = 4;
        renderComboStep();
    } else if (comboStep === 5) {
        if (comboSelections.customIngredients.length === 0) {
            showToast('Selecione pelo menos 1 ingrediente para a pizza.');
            return;
        }
        comboStep = 4;
        const comboContent = document.getElementById('combo-modal-content');
        if (comboContent) comboContent.scrollTop = 0;
        renderComboStep();
    } else {
        addComboToCart();
    }
}

function prevComboStep() {
    if (comboStep > 1) {
        if (comboStep === 5) {
            comboStep = 2;
        } else if (comboStep === 4 && currentCombo.id === 'casal' && comboSelections.flavors[0] === COMBO_CUSTOM_PIZZA_ID) {
            comboStep = 5;
        } else {
            comboStep = comboStep === 4 && currentCombo.id !== 'perfeito' ? 2 : comboStep - 1;
        }
        renderComboStep();
    }
}

function toggleComboCustomIngredient(ingredientId) {
    if (!currentCombo || currentCombo.id !== 'casal' || !comboSelections.flavors.includes(COMBO_CUSTOM_PIZZA_ID)) return;

    if (comboSelections.customIngredients.includes(ingredientId)) {
        comboSelections.customIngredients = comboSelections.customIngredients.filter(id => id !== ingredientId);
    } else {
        if (comboSelections.customIngredients.length >= 5) {
            showToast('Você pode escolher no máximo 5 ingredientes.');
            return;
        }
        comboSelections.customIngredients.push(ingredientId);
    }

    renderComboStep();
    updateComboSummary();
}

function selectComboFlavor(id, isSweet) {
    if (isSweet) {
        comboSelections.sweetFlavor = id;
    } else {
        const canHalf = ['familia', 'perfeito'].includes(currentCombo.id);
        const max = canHalf ? 2 : 1;

        if (comboSelections.flavors.includes(id)) {
            comboSelections.flavors = comboSelections.flavors.filter(fid => fid !== id);
        } else {
            if (comboSelections.flavors.length >= max) {
                if (max === 1) comboSelections.flavors = [id];
                else comboSelections.flavors[1] = id;
            } else {
                comboSelections.flavors.push(id);
            }
        }
    }

    if (currentCombo.id === 'casal') {
        if (!comboSelections.flavors.includes(COMBO_CUSTOM_PIZZA_ID)) {
            comboSelections.customIngredients = [];
        }
        renderComboStep();
        updateComboSummary();
        return;
    }

    syncComboFlavorSelection(isSweet);
}

function syncComboFlavorSelection(isSweet) {
    const isTwoFlavorCombo = currentCombo.id === 'familia' || (currentCombo.id === 'perfeito' && !isSweet);

    document.querySelectorAll('#combo-modal-content .flavor-card').forEach(card => {
        card.classList.remove('selected-1', 'selected-2');
        // Also remove active from overlays
        const overlay = card.querySelector('.flavor-card-selection-overlay');
        if (overlay) overlay.classList.remove('active', 'selected-1', 'selected-2');
    });

    comboSelections.flavors.forEach((flavorId, index) => {
        const flavorCards = document.querySelectorAll('#combo-modal-content .flavor-card');
        const card = [...flavorCards].find(item => Number(item.dataset.flavorId) === flavorId);
        if (card) {
            card.classList.add(index === 0 ? 'selected-1' : 'selected-2');
            // Add active to overlay and update text
            const overlay = card.querySelector('.flavor-card-selection-overlay');
            if (overlay) {
                overlay.classList.add('active', index === 0 ? 'selected-1' : 'selected-2');
                const span = overlay.querySelector('span');
                if (span) {
                    span.textContent = isTwoFlavorCombo ? (index === 0 ? '1º SABOR' : '2º SABOR') : 'Sabor Escolhido';
                }
            }
        }
    });

    if (isSweet && comboSelections.sweetFlavor) {
        const sweetCard = [...document.querySelectorAll('#combo-modal-content .flavor-card')]
            .find(card => Number(card.dataset.flavorId) === comboSelections.sweetFlavor);
        if (sweetCard) {
            sweetCard.classList.add('selected-1');
            const overlay = sweetCard.querySelector('.flavor-card-selection-overlay');
            if (overlay) overlay.classList.add('active', 'selected-1');
        }
    }

    updateComboSummary();
}

function selectComboBorder(id) {
    comboSelections.border = id;

    // Atualiza a seleção sem recriar os cards/imagens das bordas.
    document.querySelectorAll('#combo-modal-content [data-combo-border]').forEach(button => {
        const selected = button.dataset.comboBorder === id;
        button.classList.toggle('border-red-500', selected);
        button.classList.toggle('bg-red-50', selected);
        button.classList.toggle('shadow-sm', selected);
        button.classList.toggle('border-gray-200', !selected);
        button.classList.toggle('hover:border-red-300', !selected);
    });

    updateComboSummary();
    updateComboPrice();
}

function selectComboDrink(id) {
    comboSelections.drink = id;

    // Atualiza somente os botões do refrigerante. Recriar toda a etapa
    // fazia as imagens das pizzas recarregarem e piscarem no mobile.
    document.querySelectorAll('#combo-modal-content [data-combo-drink]').forEach(button => {
        const selected = button.dataset.comboDrink === id;
        button.classList.toggle('border-red-500', selected);
        button.classList.toggle('bg-red-50', selected);
        button.classList.toggle('text-red-700', selected);
        button.classList.toggle('font-bold', selected);
        button.classList.toggle('border-gray-200', !selected);
        button.classList.toggle('text-gray-600', !selected);
        button.classList.toggle('hover:border-red-200', !selected);
    });

    updateComboSummary();
}

function updateComboSummary() {
    const summary = document.getElementById('combo-selection-summary');
    const nextBtn = document.getElementById('combo-next-btn');
    let text = "🍕 ";
    let ready = false;

    if (currentCombo.id === 'individual') {
        if (comboSelections.flavors.length > 0) {
            const p = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[0]);
            text += `Sabor: ${p.name}`;
            ready = true;
        } else {
            text += "Escolha seu sabor...";
        }
    } else if (currentCombo.id === 'casal') {
        if (comboSelections.flavors.length > 0) {
            const pizza = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[0]);
            if (pizza.id === COMBO_CUSTOM_PIZZA_ID) {
                const selectedIngredients = COMBO_CUSTOM_INGREDIENTS
                    .filter(ingredient => comboSelections.customIngredients.includes(ingredient.id))
                    .map(ingredient => ingredient.name);
                if (comboStep === 2) {
                    text += 'Escolha os ingredientes na próxima etapa';
                    ready = true;
                } else if (selectedIngredients.length > 0) {
                    text += 'Pizza personalizada: ' + selectedIngredients.join(', ');
                    ready = true;
                } else {
                    text += 'Selecione pelo menos 1 ingrediente';
                }
            } else {
                text += 'Sabor: ' + pizza.name;
                ready = true;
            }
            text += ' | Guaraná Antarctica 2L';

            const selectedBorder = getComboBorder();
            if (selectedBorder && selectedBorder.id !== 'sem_borda') {
                text += ' | Borda adicional: ' + selectedBorder.name + ' (+' + formatCurrency(getComboBorderPrice()) + ')';
            }
        } else {
            text += 'Escolha o sabor da pizza...';
        }
    } else if (currentCombo.id === 'familia') {
        const hasFlavors = comboSelections.flavors.length >= 1;
        const hasDrink = !!comboSelections.drink;

        if (hasFlavors && hasDrink) {
            const p1 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[0]);
            const d = comboSelections.drink === 'fanta' ? 'Fanta' : 'Guaraná';
            if (comboSelections.flavors.length === 1) {
                text += `Inteira: ${p1.name} | ${d}`;
            } else {
                const p2 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[1]);
                text += `${p1.name} / ${p2.name} | ${d}`;
            }
            ready = true;
        } else if (!hasFlavors) {
            text += "Escolha o sabor...";
        } else {
            text += "Escolha o refrigerante...";
        }
    } else if (currentCombo.id === 'perfeito') {
        if (comboStep === 2) {
            if (comboSelections.flavors.length >= 1) {
                const p1 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[0]);
                if (comboSelections.flavors.length === 1) {
                    text += `Salgada Inteira: ${p1.name}`;
                } else {
                    const p2 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[1]);
                    text += `Salgada: ${p1.name} + ${p2.name}`;
                }
                ready = true;
            } else {
                text += "Escolha a pizza salgada...";
            }
        } else {
            const hasSweet = !!comboSelections.sweetFlavor;
            const hasDrink = !!comboSelections.drink;

            if (hasSweet && hasDrink) {
                const ps = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.sweetFlavor);
                const p1 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[0]);
                const d = comboSelections.drink === 'fanta' ? 'Fanta' : 'Guaraná';

                if (comboSelections.flavors.length === 1) {
                    text += `Salgada: ${p1.name} | Doce: ${ps.name} | ${d}`;
                } else {
                    const p2 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[1]);
                    text += `Salgada: ${p1.name}/${p2.name} | Doce: ${ps.name} | ${d}`;
                }
                ready = true;
            } else if (!hasSweet) {
                text += "Escolha a pizza doce...";
            } else {
                text += "Escolha o refrigerante...";
            }
        }
    }

    summary.textContent = text;
    nextBtn.disabled = !ready;
}

function addComboToCart() {
    let details = "";
    let finalName = currentCombo.name;

    if (currentCombo.id === 'individual') {
        const p = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[0]);
        details = `Sabor: ${p.name}`;
    } else if (currentCombo.id === 'casal') {
        const pizza = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[0]);
        if (pizza.id === COMBO_CUSTOM_PIZZA_ID) {
            const selectedIngredients = COMBO_CUSTOM_INGREDIENTS
                .filter(ingredient => comboSelections.customIngredients.includes(ingredient.id))
                .map(ingredient => ingredient.name);
            if (selectedIngredients.length === 0) {
                showToast('Selecione pelo menos 1 ingrediente para a pizza.');
                return;
            }
            details = 'Pizza personalizada: ' + selectedIngredients.join(', ') + ' ' + String.fromCharCode(7) + ' Refri: Guaraná Antarctica 2L';
        } else {
            details = 'Sabor: ' + pizza.name + ' ' + String.fromCharCode(7) + ' Refri: Guaraná Antarctica 2L';
        }
    } else if (currentCombo.id === 'familia') {
        const p1 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[0]);
        const d = comboSelections.drink === 'fanta' ? 'Fanta' : 'Guaraná';
        if (comboSelections.flavors.length === 1) {
            details = `Inteira: ${p1.name} • Refri: ${d} 2L`;
        } else {
            const p2 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[1]);
            details = `Sabores: ${p1.name} / ${p2.name} • Refri: ${d} 2L`;
        }
    } else if (currentCombo.id === 'perfeito') {
        const p1 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[0]);
        const ps = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.sweetFlavor);
        const d = comboSelections.drink === 'fanta' ? 'Fanta' : 'Guaraná';
        if (comboSelections.flavors.length === 1) {
            details = `Salgada Inteira: ${p1.name} • Doce: ${ps.name} • Refri: ${d} 2L`;
        } else {
            const p2 = ALL_PIZZA_FLAVORS.find(f => f.id === comboSelections.flavors[1]);
            details = `Salgada: ${p1.name}/${p2.name} • Doce: ${ps.name} • Refri: ${d} 2L`;
        }
    }

    const selectedBorder = getComboBorder();
    if (selectedBorder && selectedBorder.id !== 'sem_borda') {
        details += ` • Borda: ${selectedBorder.name}`;
    }

    const item = {
        name: finalName,
        price: currentCombo.price + getComboBorderPrice(),
        details: details,
        type: 'combo',
        isCombo: true
    };

    addToCart(item);
    closeComboModal();
}

function openProductModal(item) {
    if (item?.id === 141 || item?.id === 149) {
        openEsfihaComboModal(item);
        return;
    }

    currentModalItem = item;
    currentModalChoice = null;
    const modal = document.getElementById('product-modal');
    const modalImg = document.getElementById('modal-img');
    const modalName = document.getElementById('modal-name');
    const modalDesc = document.getElementById('modal-desc');
    const modalSizesContainer = document.getElementById('modal-sizes-container');
    const modalBordersContainer = document.getElementById('modal-borders-container');
    const modalBorderSelect = document.getElementById('modal-border-select');
    const modalNote = document.getElementById('modal-note');

    if (!modal) return;

    // Preencher dados básicos
    modalImg.src = item.img;
    modalImg.onerror = () => {
        modalImg.src = 'assets/thumbs/logosemfundo.webp';
    };
    modalName.textContent = item.name.toUpperCase();
    modalDesc.textContent = item.desc;
    modalNote.value = '';
    renderModalChoice(item.choice || null);

    const hasVariations = item.prices && typeof item.prices === 'object';

    // Lógica para Pizzas
    if (item.type === 'pizza') {
        currentModalSize = 'M';
        modalSizesContainer.classList.remove('hidden');
        modalBordersContainer.classList.remove('hidden');

        // Renderizar tamanhos
        const sizes = {
            M: { label: 'Média', size: '25cm' },
            G: { label: 'Grande', size: '35cm' }
        };

        const sizesGrid = document.getElementById('modal-sizes-grid');
        sizesGrid.innerHTML = Object.keys(sizes).map(size => `
            <button type="button" class="modal-size-btn p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${size === 'M' ? 'border-red-500 bg-red-50 text-red-700 font-bold' : 'border-gray-200 text-gray-500'}"
                onclick="setModalSize('${size}')" id="size-btn-${size}">
                <span class="text-sm">${sizes[size].label}</span>
                <span class="text-[10px] opacity-60 font-normal mt-0.5">${sizes[size].size}</span>
            </button>
        `).join('');

        // Preencher Bordas
        renderModalBorders();
        modalBorderSelect.onchange = updateModalPrice;

    } else if (hasVariations) {
        // Lógica para Bebidas com variações
        currentModalSize = Object.keys(item.prices)[0];
        modalSizesContainer.classList.remove('hidden');
        modalBordersContainer.classList.add('hidden');

        const sizesGrid = document.getElementById('modal-sizes-grid');
        sizesGrid.innerHTML = Object.keys(item.options).map(key => `
            <button type="button" class="modal-size-btn p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${key === currentModalSize ? 'border-red-500 bg-red-50 text-red-700 font-bold' : 'border-gray-200 text-gray-500'}"
                onclick="setModalSize('${key}')" id="size-btn-${key}">
                <span class="text-[10px] sm:text-xs font-bold">${item.options[key].label}</span>
                <span class="text-[10px] opacity-60 font-normal mt-0.5">${item.options[key].sub}</span>
            </button>
        `).join('');

    } else {
        // Lógica para Bebidas comuns
        modalSizesContainer.classList.add('hidden');
        modalBordersContainer.classList.add('hidden');
    }

    updateModalPrice();
    updateModalAddButton();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('modal-open');

    if (window.lucide) {
        lucide.createIcons({
            root: modal
        });
    }
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.classList.remove('modal-open');
    }
}

function setModalSize(size) {
    currentModalSize = size;
    document.querySelectorAll('.modal-size-btn').forEach(btn => {
        btn.classList.remove('border-red-500', 'bg-red-50', 'text-red-700', 'font-bold');
        btn.classList.add('border-gray-200', 'text-gray-500');
    });
    const selectedBtn = document.getElementById(`size-btn-${size}`);
    if (selectedBtn) {
        selectedBtn.classList.add('border-red-500', 'bg-red-50', 'text-red-700', 'font-bold');
        selectedBtn.classList.remove('border-gray-200', 'text-gray-500');
    }

    // Atualizar labels das bordas se for pizza
    if (currentModalItem && currentModalItem.type === 'pizza') {
        renderModalBorders();
    }

    updateModalPrice();
}

function renderModalChoice(choice) {
    const container = document.getElementById('modal-choices-container');
    const label = document.getElementById('modal-choices-label');
    const grid = document.getElementById('modal-choices-grid');
    if (!container || !label || !grid) return;

    if (!choice || !Array.isArray(choice.options) || choice.options.length === 0) {
        container.classList.add('hidden');
        grid.innerHTML = '';
        return;
    }

    label.textContent = choice.label || 'Escolha uma opção';
    grid.innerHTML = choice.options.map(option => `
        <button type="button" class="modal-choice-btn p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${option.id === currentModalChoice ? 'border-red-500 bg-red-50 text-red-700 font-bold' : 'border-gray-200 text-gray-500'}"
            onclick="setModalChoice('${option.id}')" id="choice-btn-${option.id}">
            <span class="text-sm">${option.label}</span>
        </button>
    `).join('');

    container.classList.remove('hidden');
}

function setModalChoice(choiceId) {
    if (!currentModalItem?.choice) return;
    const isValid = currentModalItem.choice.options.some(option => option.id === choiceId);
    if (!isValid) return;

    currentModalChoice = choiceId;
    renderModalChoice(currentModalItem.choice);
    updateModalPrice();
    updateModalAddButton();
}

function updateModalAddButton() {
    const button = document.getElementById('modal-add-btn');
    if (!button) return;

    const requiresChoice = currentModalItem?.choice?.options?.length > 0;
    const ready = !requiresChoice || !!currentModalChoice;
    button.disabled = !ready;
    button.classList.toggle('opacity-50', !ready);
    button.classList.toggle('cursor-not-allowed', !ready);
}

function renderModalBorders() {
    const select = document.getElementById('modal-border-select');
    if (!select) return;

    const currentBorder = select.value || 'sem_borda';

    select.innerHTML = BORDAS.map(b => `
        <option value="${b.id}">${b.name}${b.prices[currentModalSize] > 0 ? ` (+ ${formatCurrency(b.prices[currentModalSize])})` : ''}</option>
    `).join('');

    select.value = currentBorder;
}

function updateModalPrice() {
    if (!currentModalItem) return;

    let price = 0;
    if (currentModalItem.type === 'pizza') {
        const selectedChoice = currentModalItem.choice?.options?.find(option => option.id === currentModalChoice) || null;
        price = getPizzaPrice(currentModalItem, currentModalSize, selectedChoice);
        const borderId = document.getElementById('modal-border-select').value;
        const border = BORDAS.find(b => b.id === borderId);
        if (border) price += border.prices[currentModalSize];
    } else if (currentModalItem.prices && typeof currentModalItem.prices === 'object') {
        price = currentModalItem.prices[currentModalSize];
    } else {
        price = currentModalItem.price;
    }

    document.getElementById('modal-price-display').textContent = formatCurrency(price);
}

document.getElementById('modal-add-btn').onclick = () => {
    if (!currentModalItem) return;

    if (currentModalItem.choice?.options?.length > 0 && !currentModalChoice) {
        showToast(`Escolha: ${currentModalItem.choice.label || 'uma opção'}`);
        return;
    }

    const note = document.getElementById('modal-note').value.trim();
    let itemToAdd = {};

    if (currentModalItem.type === 'pizza') {
        const borderId = document.getElementById('modal-border-select').value;
        const borderObj = BORDAS.find(b => b.id === borderId);
        const borderDisplay = borderObj.id !== 'sem_borda' ? `Borda de ${borderObj.name}` : 'Sem Borda';

        const sizesNames = { M: 'Média', G: 'Grande' };

        const selectedChoice = currentModalItem.choice?.options?.find(option => option.id === currentModalChoice) || null;
        let finalPrice = getPizzaPrice(currentModalItem, currentModalSize, selectedChoice);
        if (borderObj) finalPrice += borderObj.prices[currentModalSize];

        const choiceDetails = selectedChoice
            ? ` • ${currentModalItem.choice.label}: ${selectedChoice.label}`
            : '';

        itemToAdd = {
            type: 'pizza',
            name: currentModalItem.name,
            details: `Tam: ${sizesNames[currentModalSize]} • ${borderDisplay}${choiceDetails}`,
            price: finalPrice,
            note: note
        };
    } else {
        const hasVariations = currentModalItem.prices && typeof currentModalItem.prices === 'object';
        const selectedChoice = currentModalItem.choice?.options?.find(option => option.id === currentModalChoice);
        const baseDetails = hasVariations ? currentModalItem.options[currentModalSize].label : currentModalItem.desc;
        const choiceDetails = selectedChoice
            ? ` • ${currentModalItem.choice.label}: ${selectedChoice.label}`
            : '';

        itemToAdd = {
            type: currentModalItem.type || 'item',
            name: currentModalItem.name,
            details: `${baseDetails}${choiceDetails}`,
            price: hasVariations ? currentModalItem.prices[currentModalSize] : currentModalItem.price,
            note: note
        };
    }

    addToCart(itemToAdd);
    closeProductModal();
};

const renderHalfCard = () => {
    const card = document.createElement('div');
    card.className = "half-card-full bg-red-600 rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 text-white cursor-pointer hover:bg-red-700 transition-all shadow-xl relative overflow-hidden group";
    card.onclick = openHalfModal;

    card.innerHTML = `
        <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <svg class="w-32 h-32 md:w-48 md:h-48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15.5 5.5a11 11 0 0 1-11 11L4 20l3.5-.5a11 11 0 0 1 11-11l-.9-3.4z"></path><path d="M7 16l5.5-5.5"></path></svg>
        </div>
        <div class="flex-1 relative z-10 text-center md:text-left">
            <span class="bg-white/20 text-[10px] md:text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">Funcionalidade Exclusiva</span>
            <h3 class="text-2xl md:text-4xl font-black mb-3 font-playfair tracking-tight">CRIAR PIZZA MEIO A MEIO</h3>
            <p class="text-sm md:text-base opacity-90 max-w-md mb-6 leading-relaxed">Não consegue decidir? Escolha dois dos seus sabores favoritos em uma única pizza Média ou Grande.</p>
            <div class="flex flex-wrap justify-center md:justify-start gap-3">
                <span class="flex items-center gap-2 bg-black/10 px-4 py-2 rounded-xl text-xs font-bold border border-white/10 italic">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m8 12 2.5 2.5L16 9"></path></svg> Média 6 Fatias
                </span>
                <span class="flex items-center gap-2 bg-black/10 px-4 py-2 rounded-xl text-xs font-bold border border-white/10 italic">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m8 12 2.5 2.5L16 9"></path></svg> Grande 8 Fatias
                </span>
            </div>
        </div>
        <div class="relative z-10 bg-white text-red-600 p-4 md:p-6 rounded-2xl flex flex-col items-center justify-center gap-1 shadow-lg group-hover:scale-105 transition-transform">
            <span class="text-[10px] font-black uppercase">Monte Agora</span>
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path></svg>
        </div>
    `;
    return card;
};

const renderMenu = (onComplete) => {
    const container = document.getElementById('pizzas-container');
    if (!container) return;
    container.innerHTML = '';

    let categoryIndex = 0;
    const renderNextCategory = () => {
        if (categoryIndex >= CATEGORIES.length) {
            if (typeof onComplete === 'function') onComplete();
            return;
        }

        const cat = CATEGORIES[categoryIndex++];
        const section = document.createElement('section');
        section.id = `category-${cat.id}`;
        section.className = "category-section scroll-mt-32 mb-12 px-1";

        const title = document.createElement('h2');
        title.className = "text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-red-500 inline-block";
        title.textContent = cat.label;
        section.appendChild(title);

        // Grid específico para meio a meio (full width no desktop)
        let gridClassName = "grid grid-cols-1 md:grid-cols-2 gap-4";
        if (cat.type === 'half') {
            gridClassName = "grid grid-cols-1 gap-4"; // Full width para meio a meio
        }
        const grid = document.createElement('div');
        grid.className = gridClassName;

        section.appendChild(grid);
        container.appendChild(section);

        if (cat.type === 'half') {
            grid.appendChild(renderHalfCard());
            setTimeout(renderNextCategory, 0);
            return;
        }

        // Renderiza poucos cards por tarefa para não prender a thread principal.
        let itemIndex = 0;
        const items = cat.items || [];
        const renderItemChunk = () => {
            const chunkEnd = Math.min(itemIndex + 6, items.length);
            while (itemIndex < chunkEnd) {
                const item = items[itemIndex++];
                if (cat.type === 'drink') {
                    grid.appendChild(renderDrinkCard(item));
                } else if (cat.type === 'combo') {
                    grid.appendChild(renderComboCard(item));
                } else {
                    grid.appendChild(renderPizzaCard(item));
                }
            }

            if (itemIndex < items.length) {
                setTimeout(renderItemChunk, 0);
            } else {
                setTimeout(renderNextCategory, 0);
            }
        };

        renderItemChunk();
    };

    if ('requestIdleCallback' in window) {
        requestIdleCallback(renderNextCategory, { timeout: 1200 });
    } else {
        setTimeout(renderNextCategory, 0);
    }
};




// ==========================================
// 6. UI DO CARRINHO (DRAWER)
// ==========================================
function updateCartUI() {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = getCartTotal();
    const deliveryFee = getDeliveryFee();

    // Badges
    const badges = [document.getElementById('cart-fab-badge')];
    badges.forEach(el => {
        if (!el) return;
        el.textContent = totalItems;
        el.style.display = totalItems > 0 ? 'flex' : 'none';
        el.classList.remove('hidden');
    });

    // Drawer Body
    const drawerBody = document.querySelector('.cart-drawer-body');
    if (cart.length === 0) {
        drawerBody.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-gray-400">
                <svg class="w-16 h-16 mb-4 opacity-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m2 11 4-7"></path><path d="M4 11h16"></path><path d="m18 11-4-7"></path><path d="m3 11 1.5 7.4a2 2 0 0 0 2 1.6h11a2 2 0 0 0 2-1.6L21 11"></path><path d="M4.5 15.5h15"></path><path d="m5 11 4-7"></path><path d="m9 11 1 9"></path><path d="m15 11-1 9"></path></svg>
                <p>Seu carrinho está vazio</p>
            </div>
        `;
    } else {
        drawerBody.innerHTML = cart.map((item, i) => `
            <div class="cart-item-card">
                <div class="flex justify-between items-start mb-2">
                    <h4 class="font-bold text-sm text-gray-900">${item.name}</h4>
                    <span class="font-bold text-sm text-red-600">${formatCurrency(item.price * item.quantity)}</span>
                </div>
                <p class="text-xs text-gray-500 mb-2">${item.details}</p>
                ${item.note ? `<p class="text-xs text-green-600 italic mb-3">Obs: ${item.note}</p>` : ''}
                
                <div class="flex items-center justify-between mt-2">
                    <div class="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-1">
                        <button class="px-2 text-gray-500 hover:text-red-600" onclick="updateCartItemQuantity(${i}, -1)">-</button>
                        <span class="text-sm font-bold w-4 text-center">${item.quantity}</span>
                        <button class="px-2 text-gray-500 hover:text-red-600" onclick="updateCartItemQuantity(${i}, 1)">+</button>
                    </div>
                    <button class="text-red-400 hover:text-red-600" onclick="removeFromCart(${i})">
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Drawer Footer Summary
    const summary = document.querySelector('.cart-summary');
    if (summary) {
        summary.innerHTML = `
            <div class="flex justify-between text-gray-500 text-sm mb-1">
                <span>Subtotal</span>
                <span>${formatCurrency(subtotal)}</span>
            </div>
            <div class="flex justify-between text-gray-500 text-sm mb-1">
                <span>Entrega</span>
                <span>A confirmar</span>
            </div>
            <div class="flex justify-between text-gray-900 font-bold text-lg mt-2 pt-2 border-t border-gray-100">
                <span>Total dos itens</span>
                <span>${formatCurrency(subtotal)}</span>
            </div>
        `;
    }

    updateCheckoutForm(); // Atualiza resumo no checkout também se aberto
}


function toggleCartDrawer() {
    document.getElementById('cart-drawer').classList.add('open');
    document.getElementById('cart-drawer-overlay').classList.add('open');
    document.body.classList.add('modal-open');
    updateCartUI();
}

function closeCartDrawer() {
    document.getElementById('cart-drawer').classList.remove('open');
    document.getElementById('cart-drawer-overlay').classList.remove('open');
    document.body.classList.remove('modal-open');
}

// ==========================================
// 7. CHECKOUT E WHATSAPP
// ==========================================
function openCheckout() {
    if (isOrderingClosedNow()) {
        closeCartDrawer();
        openClosedDayModal();
        return;
    }
    if (cart.length === 0) {
        showToast("Seu carrinho está vazio!");
        return;
    }
    closeCartDrawer();
    const checkoutSection = document.getElementById('checkout-section');
    checkoutSection.classList.remove('hidden');
    checkoutSection.classList.add('open');
    document.body.classList.add('modal-open');
    // Não definir uma região/taxa automaticamente: o cliente precisa confirmar a região de entrega.
    renderCheckoutForm();
    saveCheckoutDraft();
    if (localStorage.getItem(CHECKOUT_DRAFT_KEY)) {
        showToast('Recuperamos os dados do seu pedido neste aparelho.');
    }
}

function closeCheckout() {
    saveCheckoutDraft();
    const checkoutSection = document.getElementById('checkout-section');
    checkoutSection.classList.add('hidden');
    checkoutSection.classList.remove('open');
    document.body.classList.remove('modal-open');
}

function normalizeLocationArea(value) {
    return normalizeSearchText(value).replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

function getDeliveryRegionAliases(region) {
    const aliases = {
        'frei-oreste': ['frei oreste', 'frei orestes'],
        'can-can-de-baixo': ['can can de baixo', 'can can baixo'],
        'can-can-cima': ['can can cima', 'can can de cima'],
        'bom-sucesso-comeco': ['bom sucesso comeco', 'bom sucesso começo', 'bom sucesso'],
        'farias-ate-o-radar': ['farias ate o radar', 'farias'],
        'parque-exposicao': ['parque exposicao', 'parque de exposicao'],
        'alegre-de-baixo': ['alegre de baixo'],
        'alegre-de-cima': ['alegre de cima']
    };
    return [region.name, ...(aliases[region.id] || [])].map(normalizeLocationArea);
}

function findKnownDeliveryRegion(reverseResult) {
    const candidates = Array.isArray(reverseResult?.regionCandidates) ? reverseResult.regionCandidates : [];
    for (const candidate of candidates) {
        const name = normalizeLocationArea(candidate?.name);
        const region = TAXAS_ENTREGA.find(item => item.id !== 'cidade' && getDeliveryRegionAliases(item).includes(name));
        if (region) return region;
    }
    return null;
}

function compareLocationWithSelectedRegion(reverseResult) {
    const selected = checkoutData.deliveryRegion;
    const candidates = Array.isArray(reverseResult?.regionCandidates) ? reverseResult.regionCandidates : [];
    const detectedCity = normalizeLocationArea(reverseResult?.city || '');
    const deliveryCityAliases = ['brazopolis', 'brasopolis'];

    // A localização do GPS pode estar fora do município atendido. Não a trate como Centro ou como região padrão.
    if (detectedCity && !deliveryCityAliases.includes(detectedCity)) {
        return { status: 'outside-area', message: 'Sua localização atual parece estar fora de Brazópolis. Se o endereço de entrega fica em Brazópolis, confira se o GPS está apontando para o local correto.' };
    }
    if (!selected) return { status: 'unverified', message: 'Localização recebida. Selecione a região do endereço de entrega para calcular a taxa.' };
    if (!candidates.length) return { status: 'unverified', message: 'Não conseguimos confirmar a região automaticamente. Confira se a região selecionada corresponde ao endereço de entrega.' };
    const selectedAliases = getDeliveryRegionAliases(selected);
    const candidateNames = candidates.map(item => String(item.name || '').trim()).filter(Boolean);
    const matchedSelected = candidateNames.find(name => selectedAliases.includes(normalizeLocationArea(name)));
    if (matchedSelected) return { status: 'match', message: 'A região selecionada foi conferida com a localização. Taxa de entrega: ' + formatCurrency(selected.fee) + '.', identifiedArea: matchedSelected };
    let matchedOther = null;
    let matchedOtherCandidate = null;
    for (const candidate of candidateNames) {
        const normalizedCandidate = normalizeLocationArea(candidate);
        const region = TAXAS_ENTREGA.find(item => item.id !== 'cidade' && getDeliveryRegionAliases(item).includes(normalizedCandidate));
        if (region) { matchedOther = region; matchedOtherCandidate = candidate; break; }
    }
    if (matchedOther && matchedOther.id !== selected.id) return { status: 'mismatch', message: 'O GPS parece indicar ' + matchedOther.name + ', mas você selecionou ' + selected.name + '. A taxa continua ' + formatCurrency(selected.fee) + '; confira a região antes de concluir.', identifiedArea: matchedOtherCandidate, identifiedRegion: matchedOther.name };
    const bestCandidate = candidateNames[0];
    return { status: 'unverified', message: 'Não conseguimos confirmar a região pela localização. Confira se a opção selecionada corresponde ao endereço de entrega antes de finalizar.', identifiedArea: bestCandidate };
}

function refreshLocationRegionVerification() {
    if (!checkoutData.location) return;
    if (checkoutData.locationReverseResult) {
        const result = compareLocationWithSelectedRegion(checkoutData.locationReverseResult);
        const accuracy = Number(checkoutData.location.accuracy);
        if (Number.isFinite(accuracy) && accuracy > 1000) { result.status = 'low-accuracy'; result.message += ' A precisão estimada do GPS é de aproximadamente ±' + accuracy + ' m; confirme que esta é a localização do endereço de entrega.'; }
        checkoutData.locationVerification = result;
    } else if (!checkoutData.locationVerification || checkoutData.locationVerification.status !== 'checking') {
        checkoutData.locationVerification = { status: 'unverified', message: 'Localização capturada; ainda não foi possível verificar o bairro.' };
    }
    updateDeliveryLocationVerificationUI();
}

function updateDeliveryLocationVerificationUI() {
    const box = document.getElementById('delivery-location-verification');
    const verification = checkoutData.locationVerification;
    if (!box) return;
    box.className = 'hidden mt-3 rounded-lg border p-3 text-xs leading-relaxed';
    if (!verification) { box.textContent = ''; return; }
    box.classList.remove('hidden');
    const colors = { checking: ['border-blue-200', 'bg-blue-50', 'text-blue-800'], route: ['border-green-200', 'bg-green-50', 'text-green-800'], 'route-approximate': ['border-amber-300', 'bg-amber-50', 'text-amber-900'], match: ['border-green-200', 'bg-green-50', 'text-green-800'], mismatch: ['border-amber-300', 'bg-amber-50', 'text-amber-900'], unverified: ['border-amber-200', 'bg-amber-50', 'text-amber-800'], 'low-accuracy': ['border-amber-300', 'bg-amber-50', 'text-amber-900'], error: ['border-amber-200', 'bg-amber-50', 'text-amber-800'] };
    box.classList.add(...(colors[verification.status] || colors.unverified));
    box.textContent = verification.message;
}

async function verifyDeliveryRegionFromLocation() {
    const location = checkoutData.location;
    const config = window.SUPABASE_CONFIG;
    if (!location) return;
    if (!config?.url || !config?.publishableKey) {
        checkoutData.locationVerification = { status: 'error', message: 'A localização foi capturada, mas a verificação automática está indisponível. A taxa continua baseada na região selecionada.' };
        updateDeliveryLocationVerificationUI();
        return;
    }
    try {
        const response = await fetch(config.url.replace(/\/$/, '') + '/functions/v1/verify-delivery-region', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', apikey: config.publishableKey },
            body: JSON.stringify({ latitude: location.latitude, longitude: location.longitude, accuracy: location.accuracy })
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
            console.warn('Verificação GPS da região não concluída:', payload.code || response.status);
            checkoutData.locationVerification = { status: 'error', message: 'Localização capturada, mas não foi possível confirmar o bairro automaticamente. A taxa continua baseada em ' + (checkoutData.deliveryRegion?.name || 'sua região selecionada') + '. Confira antes de enviar.' };
            updateDeliveryLocationVerificationUI();
            return;
        }
        checkoutData.locationReverseResult = payload;
        const locationCheck = compareLocationWithSelectedRegion(payload);
        if (locationCheck.status === 'outside-area') {
            refreshLocationRegionVerification();
            if (checkoutData.deliveryRegion?.id === 'cidade') {
                resetRouteCalculation();
                checkoutData.routeDestinationSource = 'address';
                if (normalizeLocationArea(checkoutData.address).length >= 5) await calculateRouteDeliveryFee();
            }
            return;
        }

        const knownRegion = findKnownDeliveryRegion(payload);
        if (knownRegion) {
            if (checkoutData.deliveryRegion?.id !== knownRegion.id) {
                selectDeliveryRegion(knownRegion.id);
            } else {
                refreshLocationRegionVerification();
            }
            return;
        }

        // Sem correspondência segura na tabela: calcular a taxa pela distância real da rota.
        selectDeliveryRegion('cidade');
        return;
    } catch (error) {
        console.warn('Erro ao verificar região pelo GPS:', error);
        checkoutData.locationVerification = { status: 'error', message: 'Localização capturada, mas não foi possível confirmar o bairro automaticamente. A taxa continua baseada em ' + (checkoutData.deliveryRegion?.name || 'sua região selecionada') + '. Confira antes de enviar.' };
        updateDeliveryLocationVerificationUI();
    }
}

function captureUserLocation() {
    if (!navigator.geolocation) { alert('Seu navegador não suporta localização.'); return; }
    navigator.geolocation.getCurrentPosition(
        position => {
            checkoutData.location = { latitude: position.coords.latitude, longitude: position.coords.longitude, accuracy: Math.round(position.coords.accuracy) };
            resetRouteCalculation();
            checkoutData.locationReverseResult = null;
            checkoutData.locationVerification = { status: 'checking', message: 'Localização capturada. Verificando o bairro…' };
            renderCheckoutForm();
            verifyDeliveryRegionFromLocation();
        },
        error => {
            let message = 'Não foi possível obter sua localização.';
            if (error.code === 1) message = 'Permita o acesso à localização no navegador para enviar sua posição.';
            if (error.code === 2) message = 'Não foi possível determinar sua localização. Tente novamente.';
            if (error.code === 3) message = 'A localização demorou para responder. Tente novamente.';
            alert(message);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
}
function renderCheckoutForm() {
    const form = document.querySelector('.checkout-form');
    form.innerHTML = `
        <div>
            <label class="block text-xs font-bold text-gray-500 uppercase mb-2">Como deseja receber?</label>
            <div class="fulfillment-method-grid">
                <button type="button" class="fulfillment-method-btn ${checkoutData.orderType === 'delivery' ? 'active' : ''}" onclick="setOrderType('delivery')" aria-pressed="${checkoutData.orderType === 'delivery'}">
                    <i data-lucide="truck" class="w-5 h-5"></i>
                    <span><strong>Entrega</strong><small>Receber em casa</small></span>
                </button>
                <button type="button" class="fulfillment-method-btn ${checkoutData.orderType === 'pickup' ? 'active' : ''}" onclick="setOrderType('pickup')" aria-pressed="${checkoutData.orderType === 'pickup'}">
                    <i data-lucide="store" class="w-5 h-5"></i>
                    <span><strong>Retirada</strong><small>Buscar na pizzaria</small></span>
                </button>
            </div>
        </div>
        <div>
            <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Nome Completo</label>
            <input type="text" class="w-full p-3 border border-gray-300 rounded-lg focus:border-red-500 outline-none" 
                placeholder="Seu nome" value="${checkoutData.name}" oninput="checkoutData.name = this.value">
        </div>
        <div>
            <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Telefone / WhatsApp</label>
            <input type="tel" class="w-full p-3 border border-gray-300 rounded-lg focus:border-red-500 outline-none" 
                placeholder="(XX) XXXXX-XXXX" value="${checkoutData.phone}" oninput="checkoutData.phone = this.value">
        </div>
        <div id="delivery-fields" class="${checkoutData.orderType === 'delivery' ? '' : 'hidden'}">
        <div>
            <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Bairro / região de entrega</label>
            <div class="delivery-region-search-wrap">
                <span class="delivery-region-search-icon" aria-hidden="true">
                    <i data-lucide="search" class="w-4 h-4"></i>
                </span>
                <input
                    id="delivery-region-search"
                    type="text"
                    class="delivery-region-search-input"
                    placeholder="Digite seu bairro ou região"
                    autocomplete="off"
                    value="${checkoutData.deliveryRegion?.name || ''}"
                    onfocus="openDeliveryRegionSearch()"
                    oninput="updateDeliveryRegionSearch(this.value)"
                    onblur="setTimeout(() => document.getElementById('delivery-region-results')?.classList.add('hidden'), 150)"
                >
                <button type="button" class="delivery-region-clear" onclick="clearDeliveryRegion()" aria-label="Limpar região" title="Limpar região">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
                <div id="delivery-region-results" class="delivery-region-results hidden"></div>
            </div>
        </div>

        <div>
            <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Rua e número</label>
            <input type="text" class="w-full p-3 border border-gray-300 rounded-lg focus:border-red-500 outline-none"
                placeholder="Ex.: Rua das Flores, 123" value="${checkoutData.address}" oninput="handleDeliveryAddressInput(this.value)" onblur="handleDeliveryAddressBlur(this.value)">
        </div>

        <div class="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <label class="block text-xs font-bold text-gray-500 uppercase mb-2">Localização para entrega</label>
            <p class="text-xs text-gray-500 leading-relaxed mb-3">
                Envie sua localização atual para ajudar o entregador a encontrar você.
            </p>
            <button type="button" onclick="captureUserLocation()"
                class="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 border-red-500 text-red-600 font-bold hover:bg-red-50 transition-colors ${checkoutData.location ? 'bg-red-50' : 'bg-white'}">
                <i data-lucide="map-pin" class="w-5 h-5"></i>
                <span>${checkoutData.location ? 'Localização capturada ✓' : 'Enviar minha localização atual'}</span>
            </button>
            <div id="delivery-location-verification" class="hidden mt-3 rounded-lg border p-3 text-xs leading-relaxed" role="status" aria-live="polite"></div>
            <p class="text-[11px] text-gray-400 mt-2 text-center">Seu navegador pedirá permissão para acessar sua localização.</p>
            <p class="text-[10px] text-gray-400 mt-2 text-center">Rotas por <a href="https://locationiq.com" target="_blank" rel="noopener noreferrer" class="underline">Search by LocationIQ.com</a>.</p>
        </div>
        </div>
        <div>
            <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Forma de Pagamento</label>
            <div class="payment-method-grid">
                <div class="payment-method-btn ${checkoutData.paymentMethod === 'Pix' ? 'active' : ''}" onclick="setPaymentMethod('Pix')">
                    <span class="payment-icon payment-icon-pix" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7.2 3.8 4.8 4.8 4.8-4.8a3.4 3.4 0 0 0-4.8 0l-4.8 4.8-2.4-2.4a3.4 3.4 0 0 0-4.8 4.8l4.8 4.8 4.8-4.8"/><path d="m16.8 20.2-4.8-4.8-4.8 4.8a3.4 3.4 0 0 0 4.8 0l4.8-4.8 2.4 2.4a3.4 3.4 0 0 0 4.8-4.8l-4.8-4.8-4.8 4.8"/></svg>
                    </span>
                    <span class="text-xs uppercase tracking-tighter">Pix</span>
                </div>
                <div class="payment-method-btn ${checkoutData.paymentMethod === 'Dinheiro' ? 'active' : ''}" onclick="setPaymentMethod('Dinheiro')">
                    <span class="payment-icon payment-icon-cash" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9h.01M18 15h.01"/></svg>
                    </span>
                    <span class="text-xs uppercase tracking-tighter">Dinheiro</span>
                </div>
                <div class="payment-method-btn ${checkoutData.paymentMethod === 'Cartão' ? 'active' : ''}" onclick="setPaymentMethod('Cartão')">
                    <span class="payment-icon payment-icon-card" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="M2 9h20M6 15h4"/></svg>
                    </span>
                    <span class="text-xs uppercase tracking-tighter">Cartão</span>
                </div>
            </div>
        </div>
        
        <div class="bg-gray-50 p-4 rounded-lg mt-4 border border-gray-200">
            <div class="flex justify-between text-gray-600 text-sm mb-1">
                <span id="checkout-fee-label">${checkoutData.orderType === 'pickup' ? 'Retirada no local' : 'Taxa de entrega'}</span>
                <span id="checkout-delivery-fee-display">${getDeliveryFeeDisplayText()}</span>
            </div>
            <div class="flex justify-between text-gray-900 font-bold">
                 <span>Total do pedido:</span>
                 <span id="checkout-total-display">${isDeliveryFeeReady() ? formatCurrency(getCartTotal() + getDeliveryFee()) : (checkoutData.deliveryRegion?.id === 'cidade' ? 'Aguardando c\u00e1lculo do frete' : 'Selecione o bairro/regi\u00e3o')}</span>
            </div>
        </div>
    `;

    if (!window.__sanjaPaymentIconsPromise) {
        window.__sanjaPaymentIconsPromise = import('./payment-icons.js');
    }
    window.__sanjaPaymentIconsPromise.then(({ hydratePaymentIcons }) => hydratePaymentIcons(form)).catch(() => {});
    const checkoutButtonLabel = document.querySelector('#btn-send-whatsapp span');
    if (checkoutButtonLabel) checkoutButtonLabel.textContent = 'Finalizar Pedido';
    updateDeliveryLocationVerificationUI();
}

function setOrderType(type) {
    if (!['delivery', 'pickup'].includes(type)) return;
    resetPixPaymentState();
    checkoutData.orderType = type;
    renderCheckoutForm();
}

const SANJA_PIX_CONFIG = {
    // A chave Pix é pública por natureza: ela será incluída no QR Code exibido ao pagador.
    key: '45097930819',
    merchantName: 'Luan Vinicius da Silva Gonçalves',
    merchantCity: 'Brazopolis'
};

function createPixOrderCode() {
    // Identificador alfanumérico de até 25 caracteres para o campo TxID do Pix estático.
    const timePart = Math.floor(Date.now() / 1000).toString(36).toUpperCase();
    const randomBytes = new Uint8Array(6);

    if (window.crypto?.getRandomValues) {
        window.crypto.getRandomValues(randomBytes);
    } else {
        for (let i = 0; i < randomBytes.length; i++) {
            randomBytes[i] = Math.floor(Math.random() * 256);
        }
    }

    const randomPart = Array.from(
        randomBytes,
        byte => byte.toString(16).padStart(2, '0')
    ).join('').toUpperCase();

    return `SANJA${timePart}${randomPart}`;
}

function encodeCompactPixLink(amount, reference) {
    const cents = Math.round(Number(amount) * 100);
    if (!Number.isSafeInteger(cents) || cents <= 0 || cents > 0xFFFFFF) return null;

    // Referência criada localmente: SANJA + timestamp Unix em base36 + 6 bytes aleatórios em hex.
    const match = String(reference || '').match(/^SANJA([0-9A-Z]{1,7})([0-9A-F]{12})$/i);
    if (!match) return null;
    const timestamp = Number.parseInt(match[1], 36);
    if (!Number.isInteger(timestamp) || timestamp < 0 || timestamp > 0xFFFFFFFF ||
        timestamp.toString(36).toUpperCase() !== match[1].toUpperCase()) return null;

    // 13 bytes: timestamp (4), aleatoriedade (6) e valor em centavos (3).
    const bytes = new Uint8Array(13);
    bytes[0] = Math.floor(timestamp / 0x1000000) & 0xFF;
    bytes[1] = Math.floor(timestamp / 0x10000) & 0xFF;
    bytes[2] = Math.floor(timestamp / 0x100) & 0xFF;
    bytes[3] = timestamp & 0xFF;
    for (let i = 0; i < 6; i++) bytes[4 + i] = Number.parseInt(match[2].slice(i * 2, i * 2 + 2), 16);
    bytes[10] = Math.floor(cents / 0x10000) & 0xFF;
    bytes[11] = Math.floor(cents / 0x100) & 0xFF;
    bytes[12] = cents & 0xFF;
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/g, '');
}

function resetPixPaymentState() {
    checkoutData.pixPaymentScreen = false;
    checkoutData.pixContinueToWhatsApp = false;
    checkoutData.pixPaymentReference = '';
    checkoutData.pixShortCode = '';
    checkoutData.pixPaymentAmount = null;
    checkoutData.pixPaymentPayload = '';
    checkoutData.pixOrderSupabaseId = null;
    checkoutData.pixOrderRegistrationPromise = null;
    document.querySelector('.checkout-actions')?.classList.remove('hidden');
}

function createPixShortCode() {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    const bytes = new Uint8Array(8);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, byte => alphabet[byte % alphabet.length]).join('');
}

function registerPixOrderForPrinting() {
    if (checkoutData.pixOrderSupabaseId) {
        return Promise.resolve(checkoutData.pixOrderSupabaseId);
    }
    if (checkoutData.pixOrderRegistrationPromise) {
        return checkoutData.pixOrderRegistrationPromise;
    }

    const reference = checkoutData.pixPaymentReference;
    const registrationPromise = saveOrderToSupabase()
        .then(orderId => {
            if (checkoutData.pixPaymentReference === reference) {
                checkoutData.pixOrderSupabaseId = orderId;
            }
            console.log('Pedido Pix registrado para impressão:', orderId);
            return orderId;
        })
        .catch(error => {
            console.warn('Não foi possível registrar o pedido Pix antes do pagamento:', error);
            return null;
        })
        .finally(() => {
            if (checkoutData.pixPaymentReference === reference) {
                checkoutData.pixOrderRegistrationPromise = null;
            }
        });

    checkoutData.pixOrderRegistrationPromise = registrationPromise;
    return registrationPromise;
}

function showPixPaymentScreen(total, restoreExisting = false) {
    const amount = Number(Number(total).toFixed(2));
    const reference = restoreExisting && checkoutData.pixPaymentReference
        ? checkoutData.pixPaymentReference
        : createPixOrderCode();
    // Ao retomar um pedido, manter o mesmo código Pix em vez de gerar outro.
    const payload = restoreExisting && checkoutData.pixPaymentPayload
        ? checkoutData.pixPaymentPayload
        : window.SanjaPixQR.buildPixPayload({
            key: SANJA_PIX_CONFIG.key,
            amount,
            merchantName: SANJA_PIX_CONFIG.merchantName,
            merchantCity: SANJA_PIX_CONFIG.merchantCity,
            txid: reference
        });

    checkoutData.pixPaymentReference = reference;
    if (!checkoutData.pixShortCode) checkoutData.pixShortCode = createPixShortCode();
    checkoutData.pixPaymentAmount = amount;
    checkoutData.pixPaymentPayload = payload;
    checkoutData.pixPaymentScreen = true;

    const form = document.querySelector('.checkout-form');
    const actions = document.querySelector('.checkout-actions');
    if (!form || !actions) throw new Error('A tela de pagamento não está disponível.');
    actions.classList.add('hidden');

    form.innerHTML = `
        <section class="-mt-2 space-y-3 text-center" aria-labelledby="pix-payment-title">
            <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700 text-base font-extrabold">PIX</div>
            <h3 id="pix-payment-title" class="text-lg font-bold text-gray-900">Pague com Pix</h3>
            <p class="text-sm leading-relaxed text-gray-600">Escaneie o QR Code com o aplicativo do seu banco ou copie o código Pix para pagar no mesmo celular.</p>
            <div class="mx-auto inline-flex rounded-2xl border border-gray-200 bg-white p-2 shadow-sm">
                <img id="pix-payment-qr" class="h-52 w-52 max-w-full object-contain" width="208" height="208" alt="QR Code Pix do pedido" />
            </div>
            <div class="text-left">
                <label for="pix-payment-code" class="mb-2 block text-xs font-bold uppercase text-gray-500">Pix copia e cola</label>
                <input id="pix-payment-code" type="text" readonly value="${payload}" aria-label="Código Pix copia e cola" class="w-full h-12 rounded-lg border border-gray-300 bg-gray-50 px-3 text-sm text-gray-700 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100" style="text-overflow:clip;" />
                <button type="button" onclick="copyPixPaymentCode()" class="mt-2 w-full rounded-lg border-2 border-green-600 px-4 py-3 font-bold text-green-700 transition hover:bg-green-50">Copiar Pix copia e cola</button>
            </div>
            <div class="rounded-xl bg-gray-50 p-4">
                <p class="text-xs font-semibold uppercase tracking-wide text-gray-500">Valor do pedido</p>
                <p class="mt-1 text-3xl font-extrabold text-gray-900">${formatCurrency(amount)}</p>
                <p class="mt-2 text-sm text-gray-600">Recebedor: ${SANJA_PIX_CONFIG.merchantName}</p>
                <p class="mt-1 text-xs text-gray-500">Código do pedido: ${reference}</p>
            </div>
            <button type="button" onclick="returnToCheckoutForm()" class="w-full rounded-lg py-3 font-semibold text-gray-600 hover:bg-gray-50">Voltar ao pedido</button>
            <button type="button" onclick="continuePixToWhatsApp()" class="w-full rounded-lg bg-green-600 px-4 py-3 font-bold text-white shadow-sm transition hover:bg-green-700">Já paguei — avisar a Sanja no WhatsApp</button>
        </section>
    `;

    const qrImage = document.getElementById('pix-payment-qr');
    if (qrImage && window.SanjaPixQR?.qrDataUrl) {
        qrImage.src = window.SanjaPixQR.qrDataUrl(payload, 6, 4);
    } else if (qrImage) {
        qrImage.alt = 'Não foi possível gerar a imagem do QR Code';
        qrImage.classList.add('hidden');
        throw new Error('Não foi possível carregar o gerador de QR Code. Atualize a página e tente novamente.');
    }

    saveCheckoutDraft();
    // Registrar assim que o QR for exibido para que a comanda entre na fila
    // sem esperar o cliente pagar ou tocar em "Continuar para o WhatsApp".
    registerPixOrderForPrinting();
}

async function copyPixPaymentCode() {
    const field = document.getElementById('pix-payment-code');
    if (!field) return;
    try {
        if (navigator.clipboard?.writeText && window.isSecureContext) {
            await navigator.clipboard.writeText(field.value);
        } else {
            field.focus();
            field.select();
            if (!document.execCommand('copy')) throw new Error('Cópia indisponível');
        }
        showToast('Pix copia e cola copiado!');
    } catch (error) {
        field.focus();
        field.select();
        alert('Não foi possível copiar automaticamente. Selecione o código e copie manualmente.');
    }
}

function returnToCheckoutForm() {
    resetPixPaymentState();
    renderCheckoutForm();
}

function continuePixToWhatsApp() {
    const expectedTotal = Number((getCartTotal() + getDeliveryFee()).toFixed(2));
    if (!checkoutData.pixPaymentScreen || Number(checkoutData.pixPaymentAmount) !== expectedTotal) {
        returnToCheckoutForm();
        showToast('O total mudou. Confira o pedido e gere o Pix novamente.');
        return;
    }
    const message = `Olá! Acabei de realizar o Pix do pedido ${checkoutData.pixPaymentReference}, no valor de ${formatCurrency(checkoutData.pixPaymentAmount)}. Podem conferir o recebimento, por favor?`;
    const url = `https://api.whatsapp.com/send?phone=553591142433&text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(url, '_blank');
    if (!whatsappWindow) window.location.href = url;
}

function setPaymentMethod(method) {
    resetPixPaymentState();
    checkoutData.paymentMethod = method;
    renderCheckoutForm();
}

function updateCheckoutForm() {
    const feeLabel = document.getElementById('checkout-fee-label');
    const deliveryDisplay = document.getElementById('checkout-delivery-fee-display');
    const totalDisplay = document.getElementById('checkout-total-display');

    if (feeLabel) {
        feeLabel.textContent = checkoutData.orderType === 'pickup' ? 'Retirada no local' : 'Taxa de entrega';
    }

    if (deliveryDisplay) {
        deliveryDisplay.textContent = getDeliveryFeeDisplayText();
    }

    if (totalDisplay) {
        totalDisplay.textContent = isDeliveryFeeReady()
            ? formatCurrency(getCartTotal() + getDeliveryFee())
            : (checkoutData.deliveryRegion?.id === 'cidade' ? 'Aguardando cálculo do frete' : 'Selecione o bairro/região');
    }
}

async function sendToWhatsApp() {
    if (isOrderingClosedNow()) {
        closeCheckout();
        openClosedDayModal();
        return;
    }
    if (!checkoutData.name || !checkoutData.phone ||
        (checkoutData.orderType === 'delivery' && (!checkoutData.address || !checkoutData.deliveryRegion)) ||
        !checkoutData.paymentMethod) {
        alert(checkoutData.orderType === 'delivery'
            ? 'Por favor, preencha nome, telefone, rua e número, bairro/região e forma de pagamento.'
            : 'Por favor, preencha nome, telefone e forma de pagamento.');
        return;
    }

    // Reserve a WhatsApp tab synchronously so browsers do not block it after async work.
    // For Pix, the order is sent first and the Pix screen remains in the original tab.
    const whatsappWindow = window.open('about:blank', '_blank');
    if (whatsappWindow) {
        try {
            whatsappWindow.document.title = 'Preparando seu pedido';
            whatsappWindow.document.body.textContent = 'Preparando seu pedido para o WhatsApp\u2026';
        } catch (_) {
            // The WhatsApp navigation continues even if this tab cannot be modified.
        }
    }

    if (checkoutData.orderType === 'delivery' && checkoutData.deliveryRegion?.id === 'cidade' && !isDeliveryFeeReady()) {
        await calculateRouteDeliveryFee();
        if (!isDeliveryFeeReady()) {
            if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
            alert('Não foi possível calcular o frete com segurança. Confira o endereço, envie sua localização ou selecione uma região conhecida.');
            return;
        }
    }

    // Revalidar após uma eventual consulta de rota: o checkout pode ter atravessado o horário limite.
    if (isOrderingClosedNow()) {
        if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
        closeCheckout();
        openClosedDayModal();
        return;
    }

    const total = getCartTotal() + getDeliveryFee();
    let pixPaymentUrl = '';
    if (checkoutData.paymentMethod === 'Pix') {
        if (!checkoutData.pixShortCode) checkoutData.pixShortCode = createPixShortCode();
        try {
            const amount = Number(total.toFixed(2));
            if (!checkoutData.pixPaymentReference || Number(checkoutData.pixPaymentAmount) !== amount || !checkoutData.pixPaymentPayload) {
                checkoutData.pixPaymentReference = createPixOrderCode();
                checkoutData.pixShortCode = createPixShortCode();
                checkoutData.pixPaymentAmount = amount;
                checkoutData.pixPaymentPayload = window.SanjaPixQR.buildPixPayload({
                    key: SANJA_PIX_CONFIG.key, amount, merchantName: SANJA_PIX_CONFIG.merchantName,
                    merchantCity: SANJA_PIX_CONFIG.merchantCity, txid: checkoutData.pixPaymentReference
                });
                checkoutData.pixPaymentScreen = false;
                checkoutData.pixOrderSupabaseId = null;
                checkoutData.pixOrderRegistrationPromise = null;
                saveCheckoutDraft();
            }
        } catch (error) {
            if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
            console.error('Não foi possível preparar o Pix:', error);
            alert(error?.message || 'Não foi possível preparar o Pix. Tente novamente.');
            return;
        }
        saveCheckoutDraft();
        // O registro no Supabase continua em segundo plano para impressão, mas o link Pix
        // é reconstruído localmente e não depende de lookup ou resposta do banco.
        registerPixOrderForPrinting();
        const compactToken = encodeCompactPixLink(checkoutData.pixPaymentAmount, checkoutData.pixPaymentReference);
        if (compactToken) {
            pixPaymentUrl = 'https://sanjapizzaria.com.br/p/' + compactToken;
        } else {
            // Compatibilidade com rascunhos antigos guardados no navegador.
            const fallbackParams = new URLSearchParams({ v: Number(checkoutData.pixPaymentAmount).toFixed(2), r: checkoutData.pixPaymentReference });
            pixPaymentUrl = 'https://sanjapizzaria.com.br/pix.html?' + fallbackParams.toString();
        }
    }
    checkoutData.pixContinueToWhatsApp = false;
    const mapsUrl = checkoutData.location
        ? `https://www.google.com/maps?q=${checkoutData.location.latitude},${checkoutData.location.longitude}`
        : '';

    const now = new Date();
    const dateTime = now.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    let msg = checkoutData.paymentMethod === 'Pix'
        ? `*--- ⏳ PEDIDO AGUARDANDO PAGAMENTO ---*\n`
        : `*--- 🍕 NOVO PEDIDO 🍕 ---*\n`;
    msg += `*📅 Data:* ${dateTime}\n\n`;
    if (checkoutData.paymentMethod === 'Pix' && checkoutData.pixPaymentPayload) {
        msg += 'Fa\u00e7a o pagamento Pix aqui: ' + pixPaymentUrl + '\n\n';
    }

    if (isSanjaTestMode()) msg += '*🧪 PEDIDO DE TESTE — NÃO PREPARAR*\n\n';

    msg += `*🛒 ITENS DO PEDIDO:*\n`;
    cart.forEach(item => {
        msg += `✅ *${item.quantity}x ${item.name}*\n`;
        msg += `   └ ${item.details}\n`;
        if (item.note) msg += `   📝 *Obs:* _${item.note}_\n`;
        msg += `   *Valor:* ${formatCurrency(item.price * item.quantity)}\n\n`;
    });

    msg += `*--------------------------*\n\n`;

    msg += `*➕ RESUMO:*\n`;
    msg += checkoutData.orderType === 'pickup'
        ? `🏪 *Modalidade:* Retirada no local\n📦 *Taxa de entrega:* ${formatCurrency(0)}\n`
        : `🚚 *Modalidade:* Entrega\n📦 *Taxa de entrega:* ${formatCurrency(getDeliveryFee())}\n`;
    if (checkoutData.orderType === 'delivery' && checkoutData.deliveryRegion?.id === 'cidade' && hasCurrentRouteQuote()) {
        const quote = checkoutData.routeQuote;
        msg += '*Dist\u00e2ncia estimada da rota (ida):* ' + Number(quote.distanceKm).toFixed(2) + ' km\n';
        msg += '*C\u00e1lculo do frete:* ida e volta x R$ 1,50/km';
        if (Number(quote.calculatedRoundTripFee) < Number(quote.minimumFee)) msg += ' (taxa m\u00ednima R$ 4,00)';
        msg += '\n';
        if (quote.originApproximate) msg += '*Observação:* o número 56 não foi confirmado pelo mapa; foi usado um ponto de referência da Praça Sagrados Corações, então o frete é estimado.' + '\n';
    }
    msg += `💰 *TOTAL DO PEDIDO: ${formatCurrency(total)}*\n\n`;

    msg += `*--------------------------*\n\n`;
    msg += `*👤 DADOS DO CLIENTE:*\n`;
    msg += `*• Nome:* ${checkoutData.name}\n`;
    msg += `*• Telefone:* ${checkoutData.phone}\n`;

    if (checkoutData.orderType === 'delivery') {
        msg += `*• Endereço:* ${checkoutData.address}\n`;
        msg += `*• Região:* ${checkoutData.deliveryRegion.name}\n`;
        msg += checkoutData.location
            ? `*• Localização (GPS):* ${mapsUrl}\n`
            : `*• Localização (GPS):* Não informada\n`;
        if (checkoutData.locationVerification && ['mismatch', 'unverified', 'low-accuracy', 'error'].includes(checkoutData.locationVerification.status)) {
            msg += '*Conferência da localização:* ' + checkoutData.locationVerification.message + '\n';
        }
    } else {
        msg += `*• Recebimento:* Retirada no balcão da Sanja\n`;
    }

    msg += `*• Pagamento:* ${checkoutData.paymentMethod}\n`;


    msg += '\n';

    msg += `*--------------------------*\n`;
    msg += `_Sanja Pizzaria agradece a preferência!_ 🔥`;


    // Gera um ID de transação único (timestamp) para registrar como compra finalizada no GA4
    const transactionId = 'WA_' + new Date().getTime();

    // Log para você verificar no console do navegador se o valor está correto antes de enviar
    console.log("Enviando evento de compra para GA4:", { transactionId, total, items: cart });

    // Dispara evento de conversão para o Google Analytics (Padrão de E-commerce GA4)
    // Pedidos de teste não devem ser contabilizados como conversões reais.
    if (!isSanjaTestMode() && typeof gtag === 'function') {
        gtag('event', 'purchase', {
            'transaction_id': transactionId,
            'currency': 'BRL',
            'value': Number(total.toFixed(2)), // Garante que é um número com 2 casas decimais
            'items': cart.map(item => ({
                'item_id': item.id || item.name, // GA4 recomenda ter um ID
                'item_name': item.name,
                'price': Number(item.price),
                'quantity': item.quantity
            }))
        });

        // Mantemos o evento personalizado também
        gtag('event', 'finalizar_pedido', {
            'value': Number(total.toFixed(2)),
            'currency': 'BRL'
        });
    }

    
    const url = `https://api.whatsapp.com/send?phone=553591142433&text=${encodeURIComponent(msg)}`;

    // The WhatsApp tab was reserved before route calculation.
    // Supabase persistence is complementary and must never block WhatsApp ordering.
    let persistenceTimeout;
    try {
        const pixAlreadyRegistered = checkoutData.paymentMethod === 'Pix'
            && checkoutData.pixPaymentReference
            && checkoutData.pixPaymentAmount !== null;
        const orderSavePromise = pixAlreadyRegistered
            ? (checkoutData.pixOrderSupabaseId
                ? Promise.resolve(checkoutData.pixOrderSupabaseId)
                : (checkoutData.pixOrderRegistrationPromise || Promise.resolve(null))
                    .then(orderId => orderId || saveOrderToSupabase()))
            : saveOrderToSupabase();

        const orderId = await Promise.race([
            orderSavePromise,
            new Promise((_, reject) => {
                persistenceTimeout = setTimeout(
                    () => reject(new Error('Tempo limite ao registrar pedido no Supabase.')),
                    4000
                );
            })
        ]);
        if (orderId) console.log('Pedido registrado no Supabase:', orderId);
    } catch (error) {
        console.warn('O pedido seguir\u00e1 para o WhatsApp, mas n\u00e3o foi confirmado no Supabase:', error);
    } finally {
        clearTimeout(persistenceTimeout);
    }

    // For Pix, the full order message is opened in WhatsApp before payment.
    // The customer must tap Send in WhatsApp, then return to the original Pix screen.
    // If the new tab was blocked or closed, redirect the current tab instead.
    if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.location.href = url;
    } else {
        window.location.href = url;
    }
}


// ==========================================
// 7.5 DIA FECHADO (SEGUNDA-FEIRA)
// ==========================================
function getSanjaBusinessClock(now = new Date()) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(now);
    const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
    const weekday = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[values.weekday];
    return { day: weekday, minutes: Number(values.hour) * 60 + Number(values.minute) };
}

function isSanjaTestMode() {
    return new URLSearchParams(window.location.search).get('teste') === '1';
}

function isClosedToday() {
    return !isSanjaTestMode() && getSanjaBusinessClock().day === 1; // A pizzaria não abre às segundas-feiras.
}

function isOrderingClosedNow(now = new Date()) {
    if (isSanjaTestMode()) return false;
    const clock = getSanjaBusinessClock(now);
    if (clock.day === 1) return true;
    // Não aceita pedidos antes das 18h nem nos cinco minutos finais do expediente.
    const cutoffMinutes = [0, 5, 6].includes(clock.day) ? (23 * 60 + 55) : (22 * 60 + 55);
    return clock.minutes < (18 * 60) || clock.minutes >= cutoffMinutes;
}

function openClosedDayModal() {
    const modal = document.getElementById('closed-day-modal');
    const title = document.getElementById('closed-day-title');
    const message = document.getElementById('closed-day-message');
    const businessClock = getSanjaBusinessClock();
    const weeklyClosed = businessClock.day === 1;
    const beforeOpening = !weeklyClosed && businessClock.minutes < (18 * 60);
    if (title) title.textContent = weeklyClosed ? 'Hoje estamos fechados' : (beforeOpening ? 'Ainda não estamos recebendo pedidos' : 'Pedidos encerrados por hoje');
    if (message) message.textContent = weeklyClosed
        ? 'Não trabalhamos às segundas-feiras. Voltamos no próximo dia de funcionamento, a partir das 18h!'
        : (beforeOpening
            ? 'Nosso atendimento começa às 18h. Volte a partir desse horário para finalizar seu pedido.'
            : 'Nosso horário de pedidos de hoje foi encerrado para que a equipe consiga concluir a produção no horário. Voltamos no próximo dia de funcionamento, a partir das 18h!');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('modal-open');
    // Força o navegador a aplicar o display antes da transição de opacidade (fade in)
    setTimeout(() => modal.classList.add('visible'), 50);
}

function closeClosedDayModal() {
    const modal = document.getElementById('closed-day-modal');
    modal.classList.remove('visible'); // dispara o fade out
    document.body.classList.remove('modal-open');
    setTimeout(() => {
        modal.classList.remove('flex');
        modal.classList.add('hidden');
    }, 350); // aguarda a transição de opacidade terminar
}

// ==========================================
// 8. INICIALIZAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    restoreCheckoutDraft();
    document.addEventListener('input', event => {
        if (event.target.closest('#checkout-section')) saveCheckoutDraft();
    });
    document.addEventListener('click', event => {
        if (event.target.closest('#checkout-section')) saveCheckoutDraft();
    });
    window.addEventListener('pagehide', saveCheckoutDraft);
    requestAnimationFrame(() => {
    loadCart();
    renderCategoryButtons();
    let currentActiveCategory = null;

    const scrollActiveCategoryIntoView = (activeButton) => {
        if (!activeButton || window.innerWidth >= 768) return;

        const container = document.getElementById('categories-bar-scrolling');
        if (!container) return;

        const maxScrollLeft = container.scrollWidth - container.clientWidth;
        const targetScrollLeft = activeButton.offsetLeft - (container.clientWidth - activeButton.offsetWidth) / 2;
        const nextScrollLeft = Math.max(0, Math.min(targetScrollLeft, maxScrollLeft));

        if (Math.abs(container.scrollLeft - nextScrollLeft) < 2) return;

        container.scrollTo({
            left: nextScrollLeft,
            behavior: 'smooth'
        });
    };

    const updateCategoryTabs = (activeCategory) => {
        const buttons = document.querySelectorAll('.category-tab');
        let activeButton = null;

        buttons.forEach(btn => {
            const navCategory = CATEGORY_NAV.find(cat => cat.id === btn.dataset.category);
            const isActive = navCategory ? navCategory.includes.includes(activeCategory) : false;
            btn.classList.toggle('active', isActive);
            if (isActive) activeButton = btn;
        });

        if (currentActiveCategory !== activeCategory) {
            currentActiveCategory = activeCategory;
            requestAnimationFrame(() => scrollActiveCategoryIntoView(activeButton));
        }
    };

    const setupCategoryObserver = () => {
        if (!('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const activeCategory = entry.target.id.replace('category-', '');
                updateCategoryTabs(activeCategory);
            });
        }, { rootMargin: '-150px 0px -55% 0px', threshold: 0 });

        document.querySelectorAll('.category-section').forEach(section => observer.observe(section));
        updateCategoryTabs(CATEGORIES[0].id);
    };

    // A renderização pesada do cardápio começa só depois da primeira pintura.
    requestAnimationFrame(() => renderMenu(setupCategoryObserver));

    if (isClosedToday()) {
        openClosedDayModal();
    }

    // A promoção aparece no banner apenas nos dias ativos.
    // Nos demais dias, o banner some e o lembrete discreto é agendado.
    const promoBanner = document.getElementById('promo-pizzas');
    const promoActiveToday = isPromoDay() && !PROMO_REMINDER_TEST_MODE;
    if (promoBanner) {
        promoBanner.classList.toggle('hidden', !promoActiveToday);
    }

    if (!promoActiveToday) {
        schedulePromoReminder();
    }

    // Active Category Logic
    const categoriesBar = document.getElementById('categories-bar');
    const updateHeroHeight = () => {
        window.__sanjaHeroHeight = window.innerHeight;
    };
    updateHeroHeight();
    window.addEventListener('resize', updateHeroHeight, { passive: true });

    let scrollTick = false;
    window.addEventListener('scroll', () => {
        if (scrollTick) return;
        scrollTick = true;
        requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const header = document.getElementById('site-header');
        const categoriesBar = document.getElementById('categories-bar');
        const floatingLogo = document.getElementById('floating-logo');

        // Logo e links da navbar respondem juntos ao mesmo ponto de scroll.
        if (scrollY > 40) {
            if (header) header.classList.add('navbar-hidden');
            if (floatingLogo) floatingLogo.classList.add('navbar-hidden');
        } else {
            if (header) header.classList.remove('navbar-hidden');
            if (floatingLogo) floatingLogo.classList.remove('navbar-hidden');
        }

        // Categories bar style (keep existing)
        if (scrollY > 50) {
            if (categoriesBar) categoriesBar.classList.add('scrolled');
        } else {
            if (categoriesBar) categoriesBar.classList.remove('scrolled');
        }

        scrollTick = false;
        });
    });

    document.getElementById('cta-order-btn').onclick = () => {
        scrollToCategory('combos');
    };

    // --- Animação do CTA sem biblioteca externa ---
    const ctaBtn = document.getElementById('cta-order-btn');
    if (ctaBtn && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        ctaBtn.classList.add('cta-enter');
        ctaBtn.addEventListener('animationend', () => {
            ctaBtn.classList.remove('cta-enter');
            ctaBtn.classList.add('cta-bounce');
        }, { once: true });
    }
    });
});

// Expose global functions
window.toggleCartDrawer = toggleCartDrawer;
window.closeCartDrawer = closeCartDrawer;
window.updateCartItemQuantity = updateCartItemQuantity;
window.removeFromCart = removeFromCart;
window.openCheckout = openCheckout;
window.closeCheckout = closeCheckout;
window.sendToWhatsApp = sendToWhatsApp;
window.scrollToCategory = scrollToCategory;
window.scrollToHero = scrollToHero;
window.scrollToFooter = scrollToFooter;
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.setModalSize = setModalSize;
window.setModalChoice = setModalChoice;
window.updateModalPrice = updateModalPrice;
window.setOrderType = setOrderType;
window.setPaymentMethod = setPaymentMethod;
window.copyPixPaymentCode = copyPixPaymentCode;
window.returnToCheckoutForm = returnToCheckoutForm;
window.continuePixToWhatsApp = continuePixToWhatsApp;
window.closeClosedDayModal = closeClosedDayModal;

// Meio a Meio
window.openHalfModal = openHalfModal;
window.closeHalfModal = closeHalfModal;
window.setHalfSize = setHalfSize;
window.setHalfBorder = setHalfBorder;
window.selectFlavor = selectFlavor;
window.addHalfToCart = addHalfToCart;

// Combos
window.openComboModal = openComboModal;
window.closeComboModal = closeComboModal;
window.nextComboStep = nextComboStep;
window.prevComboStep = prevComboStep;
window.selectComboBorder = selectComboBorder;
window.selectComboDrink = selectComboDrink;
window.selectComboFlavor = selectComboFlavor;
