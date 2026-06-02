import Link from "next/link";
import "../components/navBar.css";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export default function Navbar() {
    const router = useRouter();
    const [nome, setNome] = useState("");


    useEffect(() => {
        const userName = Cookies.get("userName");

        if (userName) {
            setNome(userName);
        } else {
            // Caso o cookie suma por algum motivo, volta para o login
            router.push("/");
        }
    }, [router]);


    function logout() {
        Cookies.remove("logged");
        Cookies.remove("userName");
        router.push("/");
    }


    return (
        <nav className="navbar">

            <div className="logo">
                <h1>Seja bem-vindo, {nome || "Visitante"}!</h1>
            </div>

            <div className="menu">
                <Link href="/dashboard">Dashboard</Link>

                <Link href="/dashboard/produtos">
                    Produto
                </Link>
                <button onClick={logout}> Sair do Sistema </button>
            </div>

        </nav>
    );
}