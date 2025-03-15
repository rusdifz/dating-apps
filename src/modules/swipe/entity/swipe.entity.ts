import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from "typeorm";
import { Swipe } from "src/common/enums/swipe.enum";

@Entity({ name: 'swipe' })
export class SwipeEntity {

    @PrimaryGeneratedColumn('uuid')
    ID: string 

    @Column('uuid')
    from_user: string

    @Column('uuid')
    to_user: string

    @Column({type: 'varchar', length: 200})
    swipe_type: Swipe

    @CreateDateColumn({type: 'timestamp'})
    created_at: string

    @UpdateDateColumn({type: 'timestamp'})
    update_at: string

    @DeleteDateColumn({type: 'timestamp'})
    delete_at: string

}
