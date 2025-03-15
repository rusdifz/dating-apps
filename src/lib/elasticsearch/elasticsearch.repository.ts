import { HttpException } from "@nestjs/common";
import { ElasticsearchService } from "@nestjs/elasticsearch";
import { ESBody } from "./elasticsearch.interface";
import { mapDataList, mapDataOne } from "./elasticsearch.helper"

export class BaseESRepository {
    constructor(
        private readonly elasticsearch: ElasticsearchService
    ){}

    async paginate(from: number, size: number) {
        return {
            from: from,
            size: size
        }
    }

    async sort(sort: string, order: string) {
        return {
            sort: [{
                [sort]: {
                    order: order
                }
            }]
        }
    }

    async finds<T>(index: string, body: ESBody): Promise<{ data: T[], count: number}>{
        try {  
            const search = await this.elasticsearch.search({ index, body, type:'doc' })             
            return await mapDataList(search)

        } catch (error) {  
            console.log('err',error);
            
            throw new HttpException(error.meta.message, error.meta.statusCode);
        }
    }

    async findOne<T>(index: string, id: string, type:string = 'doc'): Promise<T>{
        try {

            const search = await this.elasticsearch.get({index, id, type})
            
            return await mapDataOne(search)
        
        } catch (error) {
            if(error.meta.statusCode == 404){
                return null
            }
            throw new HttpException(error.meta.body.found, error.meta.statusCode);
        }
    }

    //function for create or update ES
    async createOrUpdate(index: string, id: string, type: string, body: { [key: string]: any }): Promise<any>{
        
        const inputData = await this.elasticsearch.index({
            index, 
            type, 
            id: id, 
            body
        })
        
        await this.elasticsearch.indices.refresh({ index })

        return inputData
    }

    //function for create or update ES bulk data
    async bulkCreateOrUpdate(
        index: string, 
        type: string, 
        body: { [key: string]: any }
      ): Promise<any> {
        
    }

    async delete(index: string, id: string, type: string,){
        const deleteId = await this.elasticsearch.delete({ index, id: id, type })
        return deleteId
    }

}