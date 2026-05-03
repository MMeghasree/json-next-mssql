CREATE DATABASE TestDB;
GO

USE TestDB;
GO

CREATE TABLE Users (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    city VARCHAR(100)
);
GO

CREATE PROCEDURE sp_InsertUser
    @id INT,
    @name VARCHAR(100),
    @email VARCHAR(100),
    @city VARCHAR(100)
AS
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Users WHERE id=@id)
    BEGIN
        INSERT INTO Users(id, name, email, city)
        VALUES(@id, @name, @email, @city)
    END
END
GO

-- Snapshot Query
CREATE DATABASE TestDB_Snapshot
ON
(
NAME = TestDB,
FILENAME = 'D:\MSSQL\SNAPSHOT\TestDB_Snapshot.ss'
)
AS SNAPSHOT OF TestDB;
GO