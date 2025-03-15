import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from "typeorm";
import { Gender } from "src/common/enums/user.enum";

@Entity({ name: 'users' })
export class UsersEntity {

    @PrimaryGeneratedColumn('uuid')
    ID?: string 

    @Column({type: 'varchar', length: 200, nullable: false})
    username: string

    @Column({type: 'varchar', length: 200, nullable: false})
    email: string 

    @Column({type: 'varchar', length: 200, nullable: false})    
    password: string

    @Column({type: 'varchar', length: 100})
    first_name: string

    @Column({type: 'varchar', length: 100})
    last_name: string

    @Column({type: 'boolean', default: false})
    is_verified: boolean

    @Column({type: 'boolean', default: false})
    is_premium: boolean

    @Column({type: 'varchar', length: 200})
    bio: string

    @Column({type: 'varchar', length: 100})
    profile_picture: string

    @Column({type: 'int'})
    age: number 
    
    @Column({type: 'varchar', length: 200})
    gender: Gender

    @Column({type: 'varchar', length: 100})
    city: string
    
    @Column({type: 'varchar', length: 100})
    province: string
    
    @CreateDateColumn({type: 'timestamp'})
    registration_date: string

    @UpdateDateColumn({type: 'timestamp'})
    update_at?: string

    @DeleteDateColumn({type: 'timestamp'})
    delete_at?: string

}