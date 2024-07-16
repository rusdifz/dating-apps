import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, DeleteDateColumn } from "typeorm";


@Entity({ name: 'purchase' })
export class PurchaseEntity {

    @PrimaryGeneratedColumn('uuid')
    ID: string 

    @Column({type: 'varchar', length: 200, nullable: false})
    username: string

    @Column({type: 'varchar', length: 200, nullable: false})
    package_id: string

    @CreateDateColumn({type: 'timestamp'})
    purchase_date: string

    @CreateDateColumn({type: 'timestamp'})
    expiry_date: string

    @DeleteDateColumn({type: 'timestamp'})
    delete_at: string

}