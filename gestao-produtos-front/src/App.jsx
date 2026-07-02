import { useEffect, useState } from "react"
import api from "./services/api";
import CardProduto from "./components/cardProduto";
import FormProduto from "./components/FormProduto";

function App() {
  const [produto, setProduto] = useState([]);

  function buscarProdutos() {
    api.get("/produtos")
    .then((res) => {
      setProduto(res.data);
    })
  }

  useEffect(() => buscarProdutos(), []);

  function deletar(id) {
    api.delete(`produtos/${id}`).then(() => buscarProdutos());
  }
  
  return (
    <>
    <div className="max-w-4xl mx-auto p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Gestão de Produtos
        </h1>
        <p className="text-gray-600 mt-2">
          Cadastre, visualize e delete 
        </p>
      </header>
      <section className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 mb-6">
        <FormProduto onProdutoCriado={buscarProdutos}/>
      </section>
      <section>
        <h2 className="text-xl font-bold text-gray mb-4">
            Produtos Cadastrados
        </h2>
        {produto.length === 0 ? (
          <div className="border border-dashed border-gray-300 rounded-lg p-8 text-center bg-white">
            <p className="text-gray-600">
              Nenhum produto cadastrado ainda.
            </p>
          </div>
        ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {produto.map(p => (
                <CardProduto key={p.id} produto={p} onDelete={deletar} />
              ))}
            </div>
          )}
      </section>
     </div>
    </>
  )
}

export default App
