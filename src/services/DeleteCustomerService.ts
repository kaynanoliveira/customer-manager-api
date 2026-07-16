import prismaClient from "../prisma/index.js";
import type { DeleteCustomerProps } from "../types/DeleteCustomerProps.js";

class DeleteCustomerService {

    async execute({ id }: DeleteCustomerProps) {

        // VALIDAÇÃO 1: Garante que um ID foi enviado na requisição
        // Se o id vier vazio, nulo ou indefinido, a API barra a execução aqui
        if (!id) {
            throw new Error("Solicitação Inválida")
        }

        // BUSCA NO BANCO: Procura o cliente no MongoDB antes de qualquer ação
        // O findFirst vai até o banco checar se existe um registro com o ID recebido
        const findCustomer = await prismaClient.customer.findFirst({
            where: {
                id: id
            }
        })

        // VALIDAÇÃO 2: Verifica se o cliente realmente existe no sistema
        // Se a busca acima não retornar nada, dispara um erro avisando o usuário
        if (!findCustomer) {
            throw new Error("Cliente não existe!")
        }

        // EXCLUSÃO: Deleta o registro do banco com segurança
        // Como o cliente foi encontrado e validado acima, o Prisma executa a remoção física
        await prismaClient.customer.delete({
            where: {
                id: findCustomer.id
            }
        })

        // RETORNO: Devolve um objeto com a mensagem de confirmação para o Controller
        return { message: "Cliente deletado com sucesso!" }
    }

}

export { DeleteCustomerService }