import { PackageType, SubscriptionType } from "../../../common/enums/package.enum";
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn,DeleteDateColumn, UpdateDateColumn } from "typeorm";


@Entity({ name: 'package' })
export class PackageEntity {

    @PrimaryGeneratedColumn('uuid')
    ID: string 

    @Column({type: 'varchar', length: 200, nullable: false})
    package_name: PackageType

    @Column({type: 'varchar', length: 200, nullable: false})
    description: string
    
    @Column({type: 'int'})
    price: number
    
    @Column({type: 'varchar', length: 200, nullable: false})
    subscription_type: SubscriptionType

    @CreateDateColumn({ type: 'timestamp' })
    created_at: string

    @UpdateDateColumn({ type: 'timestamp' })
    updated_at: string

    @DeleteDateColumn({ type: 'timestamp' })
    delete_at: string

}