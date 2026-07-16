import prismaClient from "../prisma/index.js";
import type { CreateCustomerProps } from "../types/CreateCustomerProps.js";


class CreateCustomerService {
    async execute({ name, email }: CreateCustomerProps) { // Obriga voce a passar o nome e email

        if (!name || !email) {
            throw new Error("Preencha todos os campos!")
        }

        const newCustomer = await prismaClient.customer.create({
            data: {
                name,
                email,
                status: true
            }
        })
        return newCustomer
    }
}

export { CreateCustomerService }