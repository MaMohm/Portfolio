-- Least-privilege grants for the API MySQL account
REVOKE ALL PRIVILEGES ON `portfolio_classic`.* FROM 'portfolio_app'@'%';
GRANT SELECT, INSERT, UPDATE, DELETE ON `portfolio_classic`.* TO 'portfolio_app'@'%';
