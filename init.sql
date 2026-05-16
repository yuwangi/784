-- Create Database
SET NAMES utf8mb4;
DROP DATABASE IF EXISTS longmao;
CREATE DATABASE IF NOT EXISTS longmao CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE longmao;

-- Create Department Table
CREATE TABLE IF NOT EXISTS Department (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    parentId INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create User Table
CREATE TABLE IF NOT EXISTS User (
    id INT PRIMARY KEY, -- Custom ID to match 13 etc
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    deptId INT,
    FOREIGN KEY (deptId) REFERENCES Department(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Departments
-- Root (0) -> Children
INSERT INTO Department (id, name, parentId) VALUES (1, '总公司', 0);
INSERT INTO Department (id, name, parentId) VALUES (13, '技术部', 1);
INSERT INTO Department (id, name, parentId) VALUES (14, '人事部', 1);
INSERT INTO Department (id, name, parentId) VALUES (15, '财务部', 1);
INSERT INTO Department (id, name, parentId) VALUES (101, '前端组', 13);
INSERT INTO Department (id, name, parentId) VALUES (102, '后端组', 13);

-- Seed Users
-- Admin
INSERT INTO User (id, username, password, name, deptId) VALUES (1, 'admin', '123456', '系统管理员', 1);

-- Technicians
INSERT INTO User (id, username, password, name, deptId) VALUES (1001, 'zhangsan', '123456', '张三', 13);
INSERT INTO User (id, username, password, name, deptId) VALUES (1002, 'lisi', '123456', '李四', 13);
INSERT INTO User (id, username, password, name, deptId) VALUES (1003, 'wangwu', '123456', '王五', 13);

-- Others
INSERT INTO User (id, username, password, name, deptId) VALUES (2001, 'zhaoliu', '123456', '赵六', 14);
