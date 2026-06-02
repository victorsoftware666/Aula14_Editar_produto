'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../lib/api';
import Cookies from 'js-cookie';

export function useCadastro() {
    const router = useRouter();

    // Estados simples e separados, iguais aos do cadastro de produtos
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    // Função disparada ao clicar no botão Entrar
    function cadastro(evento: React.FormEvent) {
        evento.preventDefault(); // Evita que a página recarregue

        // Montamos o objeto que vai para a API
        const dadosCadastro = {
            username: username,
            password: password,
            name: name
        };

        api.post('/users/', dadosCadastro)
            .then((resposta) => {

                alert('Usuário cadastrado com sucesso!');


                // Vai para a página principal (Register)
                router.push('/registro');
            })
        // .catch(() => {
        // Mostra o erro simples se a senha estiver errada
        // alert('Erro: Usuário ou senha incorretos!');
        // }); 
    }

    // Exportamos tudo que a tela vai precisar
    return {
        username, setUsername,
        password, setPassword,
        name, setName,
        cadastro
    };
}