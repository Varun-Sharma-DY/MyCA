-- M1: run ONCE as the PostgreSQL superuser:
--   psql -U postgres -h localhost -f server/db/setup.sql
-- (it will ask for the postgres password)
-- Passwords below are for LOCAL DEVELOPMENT ONLY. Anything deployed must use strong ones.
CREATE ROLE myca_owner LOGIN PASSWORD 'myca_owner_dev';             -- owns the schema, runs migrations
CREATE ROLE myca_app   LOGIN PASSWORD 'myca_app_dev' NOBYPASSRLS;   -- what the API connects as
CREATE DATABASE myca_dev  OWNER myca_owner;
CREATE DATABASE myca_test OWNER myca_owner;                         -- integration tests run here
REVOKE ALL ON DATABASE myca_dev  FROM PUBLIC;
REVOKE ALL ON DATABASE myca_test FROM PUBLIC;
GRANT CONNECT ON DATABASE myca_dev  TO myca_app;
GRANT CONNECT ON DATABASE myca_test TO myca_app;
