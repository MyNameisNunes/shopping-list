import { Request, Response } from 'express';
import ShoppingItem from '../models/ShoppingItem';

// GET - Listar todos os itens
export const getItems = async (req: Request, res: Response): Promise<void> => {
  try {
    const items = await ShoppingItem.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao buscar itens', error: err });
  }
};

// POST - Criar novo item
export const createItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, price } = req.body;
    const newItem = new ShoppingItem({ name, price });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: 'Erro ao criar item', error: err });
  }
};

// PUT - Atualizar item pelo ID
export const updateItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updated = await ShoppingItem.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      res.status(404).json({ message: 'Item não encontrado' });
      return;
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Erro ao atualizar item', error: err });
  }
};

// DELETE - Remover item pelo ID
export const deleteItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await ShoppingItem.findByIdAndDelete(id);
    res.json({ message: 'Item removido com sucesso' });
  } catch (err) {
    res.status(400).json({ message: 'Erro ao remover item', error: err });
  }
};
