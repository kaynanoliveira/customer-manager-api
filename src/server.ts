import Fastify from 'fastify';
import { routes } from './routes.js';
import cors from '@fastify/cors';

// CONFIGURAÇÃO DO SERVIDOR: Cria a instância do Fastify com logs ativos
// O 'logger: true' faz com que o Fastify mostre no terminal detalhes de cada requisição que chega
const app = Fastify({ logger: true });

// GERENCIADOR DE ERROS GLOBAL: Captura qualquer erro que aconteça na API
// Se algum Service disparar um 'throw new Error', essa função intercepta o erro,
// define o status HTTP como 400 (Bad Request) e envia a mensagem limpa para o cliente
app.setErrorHandler((error: Error, request, reply) => {
    reply.code(400).send({ message: error.message })
})

// INICIALIZAÇÃO DA APLICAÇÃO: Função assíncrona que configura e liga o servidor
const start = async () => {

    // REGISTRO DE PLUGINS: Ativa o CORS e as Rotas no ecossistema do Fastify
    // O CORS permite que o seu frontend (como uma aplicação React/Next.js) consiga acessar esta API
    await app.register(cors);
    // Registra o arquivo de rotas, liberando os caminhos como /customer, /teste, etc.
    await app.register(routes);

    // EXECUÇÃO DO SERVIDOR: Tenta abrir a porta de rede para receber conexões
    try {
        // Liga o servidor na porta 3333 (o 'await' espera o processo de rede ser concluído)
        await app.listen({ port: 3333 });
    } catch (err) {
        // Caso ocorra algum erro grave (como a porta 3333 já estar em uso), fecha a aplicação imediatamente
        process.exit(1);
    }
}

// DISPARO INICIAL: Executa a função para colocar a API inteira para rodar
start();