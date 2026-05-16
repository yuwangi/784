const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
const port = 8000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Login Mock
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === '123456') {
        res.json({ success: true, message: 'Login successful' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// Get Departments
app.get('/department/getChDeptfq', async (req, res) => {
    try {
        const deptId = parseInt(req.query.deptId || '0');
        const id = req.query.id ? parseInt(req.query.id) : null;
        
        let parentIdToQuery = deptId;
        if (id !== null) {
            parentIdToQuery = id;
        }

        const departments = await prisma.department.findMany({
            where: {
                parentId: parentIdToQuery
            }
        });
        
        // Transform for tree component if needed, or return as is
        // Layui tree likely expects children property or similar structure
        // But the request implies lazy loading, so we just return the direct children
        const result = departments.map(dept => ({
            id: dept.id,
            title: dept.name, // Mapping 'name' to 'title' for common tree component requirement
            leaf: false, // In a real scenario, check if it has children
            spread: false
        }));

        // Check if nodes are leaves - rudimentary check
        for (let r of result) {
             const count = await prisma.department.count({ where: { parentId: r.id } });
             if (count === 0) {
                 r.leaf = true;
             }
        }

        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Get Users
app.get('/workflow/work/getWorkFlowUser', async (req, res) => {
    try {
        const deptId = parseInt(req.query.deptId || '0');
        const search = req.query.search || '';

        const where = {};
        if (deptId) {
            where.deptId = deptId;
        }
        if (search) {
            where.OR = [
                { name: { contains: search } },
                { username: { contains: search } }
            ];
        }

        const users = await prisma.user.findMany({
            where: where
        });

        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
