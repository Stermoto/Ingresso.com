const filmes = document.querySelectorAll('.filme');
const total = document.getElementById('total');

const valores = {
    "Mario Galaxy": 22.00,
    "Devoradores de Estrelas": 25.00,
    "Jujutsu Kaisen:Execução": 18.00
};

let valorF = 0;

filmes.forEach(card => {
    const nomeFilme = card.querySelector('h3').textContent.trim();
    const preco = valores[nomeFilme] || 0; 
    
    const btnmais = card.querySelector('.mais');
    const btnmenos = card.querySelector('.menos');
    const qntd = card.querySelector('.qntd p');
    
    let quantidade = 0;

    btnmais.addEventListener('click', () => {
        quantidade++;
        qntd.textContent = quantidade;
        valorF += preco;
        total.textContent = `R$ ${valorF.toFixed(2).replace('.', ',')}`;
    });

    btnmenos.addEventListener('click', () => {
        if (quantidade > 0) {
            quantidade--;
            qntd.textContent = quantidade;
            valorF -= preco;
            total.textContent = `R$ ${valorF.toFixed(2).replace('.', ',')}`;
        }
    });
});

document.getElementById('final').addEventListener('click', () => {
    if (valorF > 0) {
        alert(`🍿Seu pedido foi confirmado, agradecemos a preferência!  \nValor Total: R$${valorF.toFixed(2).replace('.', ',')}`);
        location.reload();
    } else {
        alert("Selecione pelo menos um ingresso!");
    }
});