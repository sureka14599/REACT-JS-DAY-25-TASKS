export const products = Array.from({length: 100}, (_, i) => ({
  id: i + 1, 
  name: `Product ${i + 1}`, 
  price: (Math.random() * 100 + 10).toFixed(2),
  category: ['electronics', 'clothing', 'books'][i % 3]
}));
