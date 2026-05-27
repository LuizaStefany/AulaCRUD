//função para obter cliente
function obterClientes(){
    return JSON.parse(localStorage.getItem("clientes")) || [];
}