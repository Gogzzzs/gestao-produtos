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
     <h1>Gestão de Produtos</h1>
     <FormProduto onProdutoCriado={buscarProdutos}/>
     <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {produto.map(p => (
          <CardProduto key={p.id} produto={p} onDelete={deletar}/>
        ))}
     </div>
    </>
  )
}

export default App
