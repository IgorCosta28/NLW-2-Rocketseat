import Knex from 'knex'
//TABELA Horarios de proffs
export async function up(knex:Knex){
    return knex.schema.createTable("class_shedule",table => {
        table.increments("id").primary()
        table.integer("week_day").notNullable()//dia da semana de 1 a 6
        table.integer("from").notNullable()//horairo que começa a aula
        table.integer("to").notNullable()//horario que termina a aula 

        table.integer("class_id")
                .notNullable()
                .references("id")
                .inTable("classes")
                .onUpdate("CASCADE")
                .onDelete("CASCADE");
    })
}

export async function down(knex:Knex){
    return knex.schema.dropTable("class_shedule")
}