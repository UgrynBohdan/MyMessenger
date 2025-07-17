-- Active: 1751991900825@@127.0.0.1@3306@messenger
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT NOT NULL PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    email VARCHAR(128) NOT NULL UNIQUE,
    password VARCHAR(128) NOT NULL,
    role VARCHAR(64) NOT NULL DEFAULT 'user',
)

CREATE TABLE contacts (
    id BIGINT AUTO_INCREMENT NOT NULL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    contact_id BIGINT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (contact_id) REFERENCES users (id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_contact (user_id, contact_id)
);

SELECT * FROM users

SELECT * FROM contacts

INSERT INTO contacts (user_id, contact_id) VALUES (1, 2)

SELECT * FROM contacts WHERE id = 1

DELETE FROM contacts WHERE id = 5

ALTER TABLE contacts
ADD UNIQUE KEY unique_user_contact (user_id, contact_id);

SELECT contacts.id as contact_id, users.name
FROM contacts
    JOIN users ON contacts.contact_id = users.id
WHERE
    contacts.user_id = 33