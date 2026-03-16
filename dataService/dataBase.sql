create TABLE users(
    id SERIAL PRIMARY KEY,
    user_name VARCHAR(255),
    password_user VARCHAR(255),
    email_user VARCHAR(255),
    create_data DATE,
    roly VARCHAR(255) 
);

create TABLE coment(
    id SERIAL PRIMARY KEY,
    create_data DATE,
    id_user INTEGER,
    content VARCHAR(255),
    post_id INTEGER,
    FOREIGN KEY (id_user) REFERENCES users(id),
    FOREIGN KEY (post_id) REFERENCES posts(id)
);

create TABLE posts(
    id SERIAL PRIMARY KEY,
    title VARCHAR(255),
    content VARCHAR(255),
    create_data DATE,
    id_user INTEGER,
    FOREIGN KEY (id_user) REFERENCES users(id)
);