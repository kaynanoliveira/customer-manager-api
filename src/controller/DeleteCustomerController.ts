import type { FastifyReply, FastifyRequest } from "fastify";
import { DeleteCustomerService } from "../services/DeleteCustomerService.js";

class DeleteCustomerController {

    async handle(request: FastifyRequest, reply: FastifyReply) {

        // CAPTURA DO ID: Extrai o parâmetro 'id' que veio na URL da rota
        // Exemplo: se a rota for /customer?id=123, o 'request.query' captura o '123'
        const { id } = request.query as { id: string }

        // INSTÂNCIA DO SERVIÇO: Cria o objeto do especialista em exclusão
        const customerService = new DeleteCustomerService();

        // EXECUÇÃO DO SERVIÇO: Dispara a lógica que vai validar e deletar o cliente
        // Usamos o 'await' para esperar o banco de dados terminar todo o processo lá no Service
        const customer = await customerService.execute({ id });

        // RESPOSTA FINAL: Envia o objeto de sucesso (com a mensagem) de volta para o cliente
        reply.send(customer);
    }

}

export { DeleteCustomerController };