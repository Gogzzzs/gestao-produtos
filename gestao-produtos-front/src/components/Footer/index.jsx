import { AiOutlineCopyrightCircle } from "react-icons/ai";

function Footer() {
    return (
        <>
            <footer className="flex justify-center items-center font-thin">
                <AiOutlineCopyrightCircle size={20} className="mr-1"/>
                <p>2026 Gabriel Gonçalves Ramos. Todos os Direitos Reservados</p>
            </footer>
        </>
    )
}

export default Footer;