// Função chamada quando o botão "Cadastrar" é clicado
function cadastrarPet() {

  // Pegando os valores digitados pelo usuário
  let nome = document.getElementById("nome").value;
  let especie = document.getElementById("especie").value;

  // Verificando qual sexo foi selecionado
  let sexoSelecionado = document.querySelector('input[name="sexo"]:checked');

  // Valor padrão caso nenhum sexo seja marcado
  let sexo = "Não informado";

  if (sexoSelecionado) {
    sexo = sexoSelecionado.value;
  }

  // Pegando os serviços selecionados
  let servicosMarcados = document.querySelectorAll(".serv:checked");

  // Variável que irá armazenar os serviços em forma de texto
  let lista = "";

  // Percorrendo os serviços marcados e concatenando
  for (let i = 0; i < servicosMarcados.length; i++) {
    lista += servicosMarcados[i].value + " ";
  }

  // Área onde o resultado será exibido
  let areaResultado = document.getElementById("resultado");

  // Verifica se a área de resultado existe
  if (areaResultado) {
    areaResultado.innerHTML = `
      <div style="border: 2px solid purple; padding: 15px; margin-top: 20px; background: white;">
        <h3 style="color: purple; margin-top: 0;">DADOS DO PET CADASTRADO</h3>
        <hr>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Espécie:</strong> ${especie}</p>
        <p><strong>Sexo:</strong> ${sexo}</p>
        <p><strong>Serviços:</strong> ${lista}</p>
        <button onclick="window.print()" style="cursor:pointer">
          Imprimir Comprovante
        </button>
      </div>
    `;
  } else {
    alert("Erro: área de resultado não encontrada.");
  }
}




