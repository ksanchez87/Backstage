const express = require('express');
const router = express.Router();

// GET all items
router.get('/', (req, res) => {
  res.json({
    items: [
      {
        id: 1,
        name: 'Item 1',
        description: 'First item',
        category: 'electronics',
      },
      { id: 2, name: 'Item 2', description: 'Second item', category: 'books' },
      {
        id: 3,
        name: 'Item 3',
        description: 'Third item',
        category: 'clothing',
      },
    ],
  });
});

// GET item by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const item = {
    id: parseInt(id),
    name: `Item ${id}`,
    description: `Description for item ${id}`,
    category: 'general',
    createdAt: new Date().toISOString(),
  };

  res.json(item);
});

// POST new item
router.post('/', (req, res) => {
  const { name, description, category } = req.body;

  if (!name || !description) {
    return res.status(400).json({
      error: 'Name and description are required',
    });
  }

  const newItem = {
    id: Date.now(),
    name,
    description,
    category: category || 'general',
    createdAt: new Date().toISOString(),
  };

  res.status(201).json(newItem);
});

// PUT update item
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, description, category } = req.body;

  const updatedItem = {
    id: parseInt(id),
    name: name || `Item ${id}`,
    description: description || `Updated description for item ${id}`,
    category: category || 'general',
    updatedAt: new Date().toISOString(),
  };

  res.json(updatedItem);
});

// DELETE item
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    message: `Item ${id} deleted successfully`,
    deletedId: parseInt(id),
  });
});

module.exports = router;
