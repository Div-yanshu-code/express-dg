import "dotenv/config";
import express from "express";

const app = express();
const port = process.env.PORT || 3000
app.use(express.json());

let teaData = [];
let nextId = 1;

// Create tea
app.post('/teas', (req, res) => {
    const { name, price } = req.body;
    const newTea = { id: nextId++, name, price };
    teaData.push(newTea);
    res.status(201).send(newTea);
});

// List all teas
app.get('/teas', (req, res) => {
    res.status(200).send(teaData);
});

// Get tea by ID
app.get('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id)); // ✅ fixed

    if (!tea) {
        return res.status(404).send('Tea not found');
    }
    res.status(200).send(tea);
});

// Update tea
app.put('/teas/:id', (req, res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    if (!tea) {
        return res.status(404).send('Tea not found');
    }
    const { name, price } = req.body;
    tea.name = name;
    tea.price = price;
    res.status(200).send(tea);
});

// Delete tea
app.delete('/teas/:id', (req, res) => {                                      // ✅ fixed slash
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id)); // ✅ fixed
    if (index === -1) {
        return res.status(404).send('Tea not found');
    }
    teaData.splice(index, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Server is running on port: ${port}...`);
});