import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

const app = express();

const port = 3002;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectDir = path.resolve(__dirname, '..');
const tasksFile = path.join(__dirname, 'data', 'tasks.json');

app.use(express.json());

app.use(cors({
    origin: [
        "http://127.0.0.1:3000",
        "https://melodious-cuchufli-2dc49c.netlify.app"
    ]
}));

app.use('/backend', (req, res) => {
    res.sendStatus(404);
});

app.use(express.static(projectDir));

const tasks = JSON.parse(
    fs.readFileSync(tasksFile, 'utf-8')
);

app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});


app.get('/api/tasks/:id', (req, res) => {

    const taskId = Number(req.params.id);

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    res.json(task);

});


app.put('/api/tasks/:id', (req, res) => {

    const taskId = Number(req.params.id);

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    task.status = req.body.status;

    fs.writeFileSync(
    tasksFile,
    JSON.stringify(tasks, null, 2)
   );

    res.json({
        message: 'Task status updated successfully',
        task
    });

});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
