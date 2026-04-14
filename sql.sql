create database exam;



 create table if not exists users(
    id serial primary key,
    name varchar(128) not null,
    email varchar(255) unique not null,
    password text not null,
    is_admin boolean not null default false
    );


    insert into users(name,email,password,is_admin) values
    ('Eshmat','abps@gmail.com','12345q',true),
    