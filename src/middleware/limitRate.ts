import { MiddlewareHandler } from "hono";
import {Env} from "../types/events";

const limitRate: MiddlewareHandler<Env> = async(c, next) => {

    const clientIp = c.req.header('cf-connecting-ip') || '127.0.0.1'
    
    const idLimit = c.env.RATE_LIMITER.idFromName(clientIp);
	const stubLimit = c.env.RATE_LIMITER.get(idLimit);

	const response = await stubLimit.fetch(new Request("http://internal/events"));
	if (response.status === 429){
		return response
	}

    await next()

    
}

export default limitRate