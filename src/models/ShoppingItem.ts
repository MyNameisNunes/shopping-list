import { time } from 'console';
import mongoose, { Schema, Document } from 'mongoose';

// Interface define os tipos dos campos para o TypeScript
export interface IShoppingItem extends Document {
  name: string;
  price: number;
}

// Schema define a estrutura no banco de dados
const ShoppingItemSchema: Schema = new Schema({
  name:  { type: String, required: true, indexedDB: true }, //Verificação de nome e indexação para busca rápida 
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, default: 1 }, //Verificação de quantidade
  bought: { type: Boolean, default: false },  //Verificação de compra
timestamp: { type: Date, default: Date.now } //Registro de data e hora
});

ShoppingItemSchema.index({ name: 'text' }); // Indexação para busca por nome
ShoppingItemSchema.index({ price: 1 }); // Indexação para busca por preço
ShoppingItemSchema.index({ quantity: 1 }); // Indexação para busca por quantidade
ShoppingItemSchema.index({ bought: 1 }); // Indexação para busca por status de compra
ShoppingItemSchema.index({ timestamp: 1 }); // Indexação para busca por data

export default mongoose.model<IShoppingItem>('ShoppingItem', ShoppingItemSchema);
