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
        <>
            <form onSubmit={handleSubmit}>
                <input placeholder="Nome" value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })} />
                <input placeholder="Descrição" value={form.descricao}
                    onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
                <input placeholder="Preço" type="number" value={form.preco}
                    onChange={(e) => setForm({ ...form, preco: e.target.value })} />
                <input placeholder="Quantidade" type="number" value={form.quantidade}
                    onChange={(e) => setForm({ ...form, quantidade: e.target.value })} />
                <input type="file" accept="image/*" ref={img}/>
                <button type="submit" disabled={carregando}>
                    {carregando ? "Cadastrando..." : "Cadastrar"}
                </button>
            </form>
        </>
    )

}

export default FormProduto;