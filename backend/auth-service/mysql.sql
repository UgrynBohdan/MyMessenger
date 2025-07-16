-- Active: 1751991900825@@127.0.0.1@3306@messenger
CREATE DATABASE messenger

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT NOT NULL PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    email VARCHAR(128) NOT NULL,
    password VARCHAR(128) NOT NULL
);

SELECT * FROM users

SELECT * FROM contacts

DELETE FROM contacts WHERE user_id = 1;

DELETE FROM users WHERE id = 1;

INSERT INTO contacts (user_id, contact_id) VALUES (34, 7)