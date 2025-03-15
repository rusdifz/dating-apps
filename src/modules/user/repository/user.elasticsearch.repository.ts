import { Injectable } from '@nestjs/common';
import { ElasticsearchService } from "@nestjs/elasticsearch";

import { BaseESRepository } from '../../../lib/elasticsearch/elasticsearch.repository';

import { ReqGetListProfileDTO } from '../dto/request.dto';
import { ESBody, ESQuery } from 'src/lib/elasticsearch/elasticsearch.interface';
import { RespUser } from '../dto/response.dto';

@Injectable()
export class UserESRepository extends BaseESRepository{
    
    private indexUser = process.env.ES_INDEX_USER

    constructor(
        elasticsearch: ElasticsearchService
    ){
        super(
            elasticsearch
        )
    }

    async getListUser(props: ReqGetListProfileDTO): Promise<{ data: any[], count: number }>{

        const queryES: ESQuery = {
            bool: {
                must_not:[
                    {
                        terms: {
                            username: props.user_exclude
                        }
                    }
                ]
            }
        }

        //setup sort & pagination 
        const [paginate, sort] = await Promise.all([
            this.paginate(
                (props.page - 1) * props.limit,
                props.limit
            ),
            this.sort('created_at.keyword', 'DESC'),
        ])

        //append query, pagination & sort to body
        const body: ESBody = {
            query: queryES,
            ...paginate,
            ...sort
        }

        //search data
        const search = await this.finds(this.indexUser, body)
        
        //return map data list
        return search

    }

    async createUser(data: RespUser){
        return await this.createOrUpdate(this.indexUser, data.id, 'doc', data)
    }
    

}
