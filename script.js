const formulario = document.querySelector(".form-despesa");
const campoNome = document.querySelector("#nome");
const campoValor = document.querySelector("#valor");
const campoCategoria = document.querySelector("#categoria");
const campoData = document.querySelector("#data");
const campoDescricao = document.querySelector("#descricao");
const elementoTotalDespesas = document.querySelector(".total-despesas");
const formularioReceita = document.querySelector(".form-receita")
const campoValorReceita = document.querySelector("#valor-receita")
const elementoTotalReceitas = document.querySelector(".total-receitas");
const elementoTotalSaldo = document.querySelector(".total-saldo");
const filtroCategoria = document.querySelector("#filtro-categoria")

let totalReceitas = Number(localStorage.getItem("receitas")) || 0;

const formatador = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

const listaDespesas = document.querySelector(".lista-despesas");

const despesas = JSON.parse(localStorage.getItem("despesas")) || [];
let despesasFiltradas = despesas;

formulario.addEventListener("submit", 
    function(event) {
        event.preventDefault();
        const nome = campoNome.value;
        const valor = campoValor.value;
        const categoria = campoCategoria.value;
        const data = campoData.value;
        const descricao = campoDescricao.value; 

        const despesa = {
            nome,
            valor: Number(valor),
            categoria,
            data,
            descricao
        };

        despesas.push(despesa)
        localStorage.setItem("despesas", JSON.stringify(despesas));

        renderizarDespesas(despesasFiltradas);

        formulario.reset();
    }
);

formularioReceita.addEventListener("submit",
    function(event) {
        event.preventDefault();
        const valorReceita = Number(campoValorReceita.value);
        totalReceitas = valorReceita;
        localStorage.setItem("receitas", JSON.stringify(totalReceitas));
        elementoTotalReceitas.textContent = formatador.format(totalReceitas);

        renderizarDespesas(despesasFiltradas);
    }
);

listaDespesas.addEventListener("click",
    function(event){
        if (event.target.classList.contains("btn-excluir")) {
            let indice = Number(event.target.getAttribute("data-indice"));

            despesas.splice(indice, 1);
            localStorage.setItem("despesas", JSON.stringify(despesas));

            if(filtroCategoria.value === "") {
                despesasFiltradas = despesas
            }else {
                despesasFiltradas = despesas.filter(function(despesa) {
                return despesa.categoria === filtroCategoria.value;
            })
            }

            renderizarDespesas(despesasFiltradas);
        }
    }
);

function renderizarDespesas (lista) {
    listaDespesas.innerHTML = "";

    let totalDespesas = 0;
    despesas.forEach(function(despesa) {
        totalDespesas = totalDespesas + despesa.valor;
    })

    lista.forEach(function(despesa, indice) {
    
        const indiceOriginal = despesas.findIndex(function(item) {
            return item === despesa;
        });

        let categoriaFormatada = "";

        if (despesa.categoria === "alimentacao") {
            categoriaFormatada = "Alimentação";
        } else if (despesa.categoria === "transporte") {
            categoriaFormatada = "Transporte";
        } else if (despesa.categoria === "moradia") {
            categoriaFormatada = "Moradia";
        } else if (despesa.categoria === "saude") {
            categoriaFormatada = "Saúde";
        } else if (despesa.categoria === "educacao") {
            categoriaFormatada = "Educação";
        } else if (despesa.categoria === "lazer") {
            categoriaFormatada = "Lazer";
        } else if (despesa.categoria === "outros") {
            categoriaFormatada = "Outros";
        }

            const dataFormada = despesa.data.split("-");
            const valorFormatado = formatador.format(despesa.valor);
            const dataFormatada = `${dataFormada[2]}/${dataFormada[1]}/${dataFormada[0]}`; 


            listaDespesas.innerHTML +=
            `<div class="card-despesa">
                <div class="info-principal"> <h3>${despesa.nome} </h3>
                <p>${valorFormatado}</p> </div>
                <div class="detalhes-despesa"> <p>Categoria: ${categoriaFormatada}</p>
                <p>Data: ${dataFormatada}</p>
                <p>Descrição: ${despesa.descricao}</p> </div>
                <button type="button" class="btn-excluir" data-indice="${indiceOriginal}">Excluir</button>
            </div>`;
            });

            elementoTotalDespesas.textContent = formatador.format(totalDespesas);

            let saldo = totalReceitas - totalDespesas;
            elementoTotalSaldo.textContent = formatador.format(saldo);
}

elementoTotalReceitas.textContent = formatador.format(totalReceitas);

renderizarDespesas(despesas);

filtroCategoria.addEventListener("change", function() {
    const categoriaSelecionada = filtroCategoria.value;

    if (categoriaSelecionada === "") {
        despesasFiltradas = despesas
    } else {
        despesasFiltradas = despesas.filter(function(despesa) {
        return despesa.categoria === categoriaSelecionada;
    })
    }

    renderizarDespesas(despesasFiltradas);
});