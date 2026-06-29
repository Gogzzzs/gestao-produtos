function CardProduto({produto, onDelete}) {
    return (
        <>
            <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "1rem", width: "200px"}}>
                <img src={produto.imgUrl} style={{ width: "100%", borderRadius: "4px" }} />
                <h2>{produto.nome}</h2>
                <p>{produto.descricao}</p>
                <p>R$ {produto.preco}</p>
                <p>Qtd: {produto.quantidade}</p>
                <button onClick={() => onDelete(produto.id)}>Deletar</button>
            </div>
        </>
    )
}

export default CardProduto