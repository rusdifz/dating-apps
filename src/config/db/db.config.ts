import { DbConfigInterface } from './db.interface';

import { UsersEntity } from '../../modules/user/entity/user.entity';
import { SwipeEntity } from '../../modules/swipe/entity/swipe.entity';
import { PackageEntity } from '../../modules/packages-premium/entity/package.entity';
import { PurchaseEntity } from '../../modules/packages-premium/entity/purchase.entity';

export const dbConfig = (): DbConfigInterface => ({
    db: {
        type: 'postgres',
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT),
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        autoLoadEntities: true,
        synchronize: false, // disabled for auto migration syncronize
        logging: false,
        entities: [
           UsersEntity, 
           SwipeEntity, 
           PackageEntity, 
           PurchaseEntity
        ]
    }
});