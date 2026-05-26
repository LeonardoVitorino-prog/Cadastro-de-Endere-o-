const cepInput = document.getElementById("cep");
const ruaInput = document.getElementById("rua");
const bairroInput = document.getElementById("bairro");
const cidadeInput = document.getElementById("cidade");
const estadoInput = document.getElementById("estado");


window.onload = () => {

    const dadosSalvos = JSON.parse(localStorage.getItem("endereco"));

    if (dadosSalvos) {
        cepInput.value = dadosSalvos.cep;
        ruaInput.value = dadosSalvos.rua;
        bairroInput.value = dadosSalvos.bairro;
        cidadeInput.value = dadosSalvos.cidade;
        estadoInput.value = dadosSalvos.estado;
    }
};


cepInput.addEventListener("blur", async () => {

    const cep = cepInput.value.replace("-", "");

    if (cep.length !== 8) {
        alert("CEP inválido!");
        return;
    }

    try {

        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        const dados = await resposta.json();

        if (dados.erro) {
            alert("CEP não encontrado!");
            return;
        }

        ruaInput.value = dados.logradouro;
        bairroInput.value = dados.bairro;
        cidadeInput.value = dados.localidade;
        estadoInput.value = dados.uf;

        const endereco = {
            cep: cepInput.value,
            rua: ruaInput.value,
            bairro: bairroInput.value,
            cidade: cidadeInput.value,
            estado: estadoInput.value
        };

        localStorage.setItem("endereco", JSON.stringify(endereco));

    } catch (erro) {

        alert("Erro ao buscar CEP");

        console.log(erro);
    }

});