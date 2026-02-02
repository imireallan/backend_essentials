DROP TABLE IF EXISTS employees;

-- Create the table
CREATE TABLE employees (
    employeeid SERIAL PRIMARY KEY,
    firstname TEXT,
    lastname TEXT,
    ssn TEXT
);

-- Insert 100 rows of dummy data instantly
INSERT INTO employees (firstname, lastname, ssn)
SELECT 
    'FirstName_' || i, 
    'LastName_' || i, 
    (100 + i) || '-' || (10 + i) || '-' || (1000 + i)
FROM generate_series(1, 100) s(i);