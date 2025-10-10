# Database/Dockerfile
FROM pgvector/pgvector:pg16

# COPY initialization SQL into the container
COPY ./Migrations /docker-entrypoint-initdb.d/Migrations
COPY ./Seeds /docker-entrypoint-initdb.d/Seeds
COPY ./Scripts /docker-entrypoint-initdb.d/Scripts

# EXPOSE default Postgres port
EXPOSE 5432