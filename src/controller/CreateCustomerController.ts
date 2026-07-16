import type { FastifyReply, FastifyRequest } from "fastify";
import { CreateCustomerService } from "../services/CreateCustomerService.js";
import type { CreateCustomerProps } from "../types/CreateCustomerProps.js";

class CreateCustomerController {
    async handle(request: FastifyRequest, reply: FastifyReply) {
        const { name, email } = request.body as CreateCustomerProps;

        const customerService = new CreateCustomerService();
        const customer = await customerService.execute({ name, email })

        reply.send(customer)
    }
}

export { CreateCustomerController };