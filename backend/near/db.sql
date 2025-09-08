DROP TABLE IF EXISTS heritage_sites;

CREATE TABLE heritage_sites (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    latitude FLOAT,
    longitude FLOAT,
    image_url TEXT,
    description TEXT
);

