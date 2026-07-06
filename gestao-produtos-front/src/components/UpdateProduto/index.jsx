import { IoCloseOutline } from "react-icons/io5";
import api from "../../services/api";
import { useRef, useState } from "react";

function UpdateProduto({isOpen, onClose, produto}) {

    const [newProduto, setNewProduto] = useState({
        nome : produto.nome,
        descricao : produto.descricao,
        preco : produto.preco,
        quantidade : produto.quantidade,
    });

    const newImg = useRef(null);
    const [carregando, setCarregando] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setCarregando(true);

        const arq = newImg.current.files[0];
        const formData = new FormData();
        formData.append("file", arq);
        formData.append("upload_preset", "gestao-produto");

        const resCloudinary = await fetch(
            "https://api.cloudinary.com/v1_1/dfqmahqnn/image/upload",
            {
                    method : "POST",
                body : formData,
            }
        );

        const dataCloudinary = await resCloudinary.json();
        

        await api.put(`/produtos/${produto.id}`, {
            ...newProduto,
            imgUrl : `${dataCloudinary.secure_url == null ? produto.imgUrl : dataCloudinary.secure_url}`,
        });

        setCarregando(false);

        window.location.reload();
    }

    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-3xl font-bold">Alterar Produto</h1>
                        <button 
                            onClick={onClose}
                            className="flex h-10 w-10 items-center justify-center rounded-md bg-red-600 text-white transition hover:bg-red-700"
                        >
                            <IoCloseOutline size={30}/>
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="grid gap-4">
                        <div className="grid gap-4 sm:grid-cols-1">
                            <input
                                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Nome"
                                value={newProduto.nome}
                                required
                                onChange={(e) => setNewProduto({ ...newProduto, nome: e.target.value })}
                            />

                            <input
                                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Descrição"
                                value={newProduto.descricao}
                                required
                                onChange={(e) => setNewProduto({ ...newProduto, descricao: e.target.value })}
                            />

                            <input
                                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Preço"
                                type="number"
                                value={newProduto.preco}
                                required
                                onChange={(e) => setNewProduto({ ...newProduto, preco: e.target.value })}
                            />

                            <input
                                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Quantidade"
                                type="number"
                                required
                                value={newProduto.quantidade}
                                onChange={(e) => setNewProduto({ ...newProduto, quantidade: e.target.value })}
                            />
                        </div>

                        <input
                            className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-gray-800 file:px-4 file:py-2 file:text-white hover:file:bg-gray-700"
                            type="file"
                            accept="image/*"
                            ref={newImg}
                        />

                        <button
                            className="bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition disabled:bg-gray-400"
                            type="submit"
                            disabled={carregando}
                        >
                        {carregando ? "Alterando..." : "Alterar"}
                        </button>
                    </form>
                </div>
                

            </div>
        </>
    )
}

export default UpdateProduto;