import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { map, Observable } from "rxjs";
import { statusOK } from "../helpers/handle-resp.helpers";
import { paginationDefault } from "../helpers/pagination.helpers";

@Injectable()
export class ResponseSuccessInterceptor implements NestInterceptor {
    async intercept(context: ExecutionContext, next: CallHandler<any>): Promise<Observable<any>> {
        const ctx = context.switchToHttp();
        const query = ctx.getRequest().query
        
        return next.handle().pipe(
            map(async response => {
                const resp = await response
                
                // if no data, return null on response data
                if(!resp) {       
                    context.switchToHttp().getResponse().status(404)             
                    return statusOK(404, resp)
                }
                
                context.switchToHttp().getResponse().status(200)

                // default response, data is directly on resp
                let httpSuccess = statusOK(200, resp)

                // list response, resp has data & paginataion, so the data is on resp.data
                if(Array.isArray(resp.data)) {
                    
                    // assign query page with default or requested value
                    let page = paginationDefault.page
                        
                    if(query.page) {
                        page = parseInt(query.page)
                    }

                    // assign query limit with default or requested value
                    let limit = paginationDefault.limit
                    
                    if(query.limit) {
                        limit = parseInt(query.limit)
                    }

                    // build pagination response
                    let pagination = {
                        page: page,
                        total: response.count,
                        total_page: Math.ceil(response.count/limit)
                    }

                     //overwrite httpSuccess variable
                    httpSuccess = statusOK(200, resp.data)
                    
                    // assign pagination property to response object
                    Object.assign(httpSuccess, { pagination })
                    
                }
                
                return httpSuccess
            })
        )
    }
}