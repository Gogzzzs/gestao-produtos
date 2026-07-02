function CardProduto({produto, onDelete}) {
    return (
        <article>
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                <img src={produto.imgUrl} className="w-full h-48 object-cover" />
                <div className="p-4">
                    <h2 className="text-lg font-semibold text-gray-800">
                        {produto.nome}
                    </h2>
                    <p className="text-gray-600 text-sm mt-1">
                        {produto.descricao}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                        <p className="text-lg font-bold text-green-500">
                            R$ {produto.preco}
                        </p>
                        <p className="text-sm text-gray-500">
                            Qtd: {produto.quantidade}
                        </p>
                        <button 
                            onClick={() => onDelete(produto.id)}
                            className="mt-4 w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition"
                            >
                            Deletar
                        </button>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default CardProduto