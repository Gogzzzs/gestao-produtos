import { useRef, useState } from "react";
import api from "../services/api";

function FormProduto({onProdutoCriado}) {
    const [form, setForm] = useState({
        nome : "",
        descricao : "",
        preco : "",
        quantidade : "",
    });

    const img = useRef(null);
    const [carregando, setCarregando] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setCarregando(true);

        const arq = img.current.files[0];
        console.log(arq);

        const formData = new FormData();
        formData.append("file",arq);
        formData.append("upload_preset", "gestao-produto");

        const resCloudinary = await fetch(
            "https://api.cloudinary.com/v1_1/dfqmahqnn/image/upload",
            {
                method : "POST",
                body : formData,
            }
        );

        const dataCloudinary = await resCloudinary.json(); 

        console.log(dataCloudinary);

        console.log("enviando pro spring:", {
                    ...form,
                    imgUrl: dataCloudinary.secure_url,
                });

        await api.post("/produtos", {
            ...form,
            imgUrl : dataCloudinary.secure_url,
        })

        setCarregando(false);

        setForm({nome : "", descricao : "", preco : "", quantidade : ""});

        img.current.value = "";

        onProdutoCriado();
    }

    return (
        <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
            <input
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nome"
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
            />

            <input
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Descrição"
                value={form.descricao}
                onChange={(e) => setForm({ ...form, descricao: e.target.value })}
            />

            <input
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Preço"
                type="number"
                value={form.preco}
                onChange={(e) => setForm({ ...form, preco: e.target.value })}
            />

            <input
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Quantidade"
                type="number"
                value={form.quantidade}
                onChange={(e) => setForm({ ...form, quantidade: e.target.value })}
            />
            </div>

            <input
            className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-gray-800 file:px-4 file:py-2 file:text-white hover:file:bg-gray-700"
            type="file"
            accept="image/*"
            ref={img}
            />

            <button
            className="bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition disabled:bg-gray-400"
            type="submit"
            disabled={carregando}
            >
            {carregando ? "Cadastrando..." : "Cadastrar"}
            </button>
        </form>
    )
    

}

export default FormProduto;