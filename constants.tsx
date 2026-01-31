
import { Module } from './types';

export const MODULES_DATA: Module[] = [
  {
    id: 1,
    title: "My Identity & Body",
    description: "Greetings, numbers, body parts, and feelings.",
    icon: "👤",
    color: "bg-blue-500",
    lessons: [
      { id: "1-1", english: "Hello!", spanish: "¡Hola!", imageUrl: "https://picsum.photos/seed/hello/400/300", category: "Greetings" },
      { id: "1-2", english: "My name is...", spanish: "Mi nombre es...", imageUrl: "https://picsum.photos/seed/name/400/300", category: "Greetings" },
      { id: "1-3", english: "One", spanish: "Uno", imageUrl: "https://picsum.photos/seed/one/400/300", category: "Numbers" },
      { id: "1-4", english: "Five", spanish: "Cinco", imageUrl: "https://picsum.photos/seed/five/400/300", category: "Numbers" },
      { id: "1-5", english: "Head", spanish: "Cabeza", imageUrl: "https://picsum.photos/seed/head/400/300", category: "Body Parts" },
      { id: "1-6", english: "Shoulders", spanish: "Hombros", imageUrl: "https://picsum.photos/seed/shoulders/400/300", category: "Body Parts" },
      { id: "1-7", english: "I am fine", spanish: "Estoy bien", imageUrl: "https://picsum.photos/seed/happy/400/300", category: "Feelings" },
    ]
  },
  {
    id: 2,
    title: "Colors & Clothes",
    description: "Discover basic colors and what to wear.",
    icon: "🎨",
    color: "bg-pink-500",
    lessons: [
      { id: "2-1", english: "Red", spanish: "Rojo", imageUrl: "https://picsum.photos/seed/red/400/300", category: "Colors" },
      { id: "2-2", english: "Blue", spanish: "Azul", imageUrl: "https://picsum.photos/seed/blue/400/300", category: "Colors" },
      { id: "2-3", english: "T-shirt", spanish: "Camiseta", imageUrl: "https://picsum.photos/seed/tshirt/400/300", category: "Clothes" },
      { id: "2-4", english: "Sneakers", spanish: "Zapatillas", imageUrl: "https://picsum.photos/seed/shoes/400/300", category: "Clothes" },
      { id: "2-5", english: "It's sunny", spanish: "Está soleado", imageUrl: "https://picsum.photos/seed/sunny/400/300", category: "Weather" },
    ]
  },
  {
    id: 3,
    title: "Home & Toys",
    description: "Explore the house and find where things are.",
    icon: "🏠",
    color: "bg-green-500",
    lessons: [
      { id: "3-1", english: "Kitchen", spanish: "Cocina", imageUrl: "https://picsum.photos/seed/kitchen/400/300", category: "Rooms" },
      { id: "3-2", english: "Bedroom", spanish: "Dormitorio", imageUrl: "https://picsum.photos/seed/bedroom/400/300", category: "Rooms" },
      { id: "3-3", english: "Sofa", spanish: "Sofá", imageUrl: "https://picsum.photos/seed/sofa/400/300", category: "Furniture" },
      { id: "3-4", english: "Under", spanish: "Debajo", imageUrl: "https://picsum.photos/seed/under/400/300", category: "Positions" },
    ]
  },
  {
    id: 4,
    title: "Healthy Food",
    description: "Yummy fruits, veggies and breakfast.",
    icon: "🍎",
    color: "bg-orange-500",
    lessons: [
      { id: "4-1", english: "Apple", spanish: "Manzana", imageUrl: "https://picsum.photos/seed/apple/400/300", category: "Fruits" },
      { id: "4-2", english: "Banana", spanish: "Banana", imageUrl: "https://picsum.photos/seed/banana/400/300", category: "Fruits" },
      { id: "4-3", english: "Carrot", spanish: "Zanahoria", imageUrl: "https://picsum.photos/seed/carrot/400/300", category: "Vegetables" },
      { id: "4-4", english: "I like pizza", spanish: "Me gusta la pizza", imageUrl: "https://picsum.photos/seed/pizza/400/300", category: "Preferences" },
    ]
  },
  {
    id: 5,
    title: "Skills & Fun",
    description: "Active games and things you can do!",
    icon: "⚽",
    color: "bg-purple-500",
    lessons: [
      { id: "5-1", english: "I can jump", spanish: "Puedo saltar", imageUrl: "https://picsum.photos/seed/jump/400/300", category: "Abilities" },
      { id: "5-2", english: "I can sing", spanish: "Puedo cantar", imageUrl: "https://picsum.photos/seed/sing/400/300", category: "Abilities" },
      { id: "5-3", english: "Soccer", spanish: "Fútbol", imageUrl: "https://picsum.photos/seed/soccer/400/300", category: "Sports" },
      { id: "5-4", english: "Birthday", spanish: "Cumpleaños", imageUrl: "https://picsum.photos/seed/birthday/400/300", category: "Celebrations" },
    ]
  }
];
