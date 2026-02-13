import type { MenuData } from '../types';

export const menuData: MenuData = {
    categories: [
        {
            id: 'grilled',
            label: 'Grilled',
            description: 'Flame-kissed perfection',
        },
        {
            id: 'crunchy',
            label: 'Crunchy',
            description: 'Crispy golden delights',
        },
        {
            id: 'veggie',
            label: 'Veggie',
            description: 'Fresh garden selections',
        },
        {
            id: 'drinks',
            label: 'Drinks',
            description: 'Refreshing beverages',
        },
    ],
    items: [
        // Grilled
        {
            id: 'grilled-chicken',
            name: 'Grilled Chicken',
            description: 'Tender chicken marinated in smoky spices, charred to perfection',
            price: 12.99,
            category: 'grilled',
            image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&q=80',
            isPopular: true,
        },
        {
            id: 'beef-kebab',
            name: 'Beef Kebab',
            description: 'Succulent beef skewers with ember-grilled flavor',
            price: 15.99,
            category: 'grilled',
            image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=80',
            isSpicy: true,
        },
        {
            id: 'lamb-chops',
            name: 'Lamb Chops',
            description: 'Premium lamb chops with rosemary and garlic',
            price: 18.99,
            category: 'grilled',
            image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
        },
        {
            id: 'grilled-salmon',
            name: 'Grilled Salmon',
            description: 'Fresh Atlantic salmon with lemon butter glaze',
            price: 16.99,
            category: 'grilled',
            image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80',
        },

        // Crunchy
        {
            id: 'crispy-wings',
            name: 'Crispy Wings',
            description: 'Golden fried chicken wings with signature sauce',
            price: 10.99,
            category: 'crunchy',
            image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&q=80',
            isPopular: true,
            isSpicy: true,
        },
        {
            id: 'fried-calamari',
            name: 'Fried Calamari',
            description: 'Crispy squid rings with tangy dipping sauce',
            price: 11.99,
            category: 'crunchy',
            image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80',
        },
        {
            id: 'onion-rings',
            name: 'Onion Rings',
            description: 'Thick-cut onions in crunchy golden batter',
            price: 6.99,
            category: 'crunchy',
            image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=800&q=80',
        },
        {
            id: 'mozzarella-sticks',
            name: 'Mozzarella Sticks',
            description: 'Breaded cheese sticks with marinara sauce',
            price: 8.99,
            category: 'crunchy',
            image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=800&q=80',
        },

        // Veggie
        {
            id: 'grilled-vegetables',
            name: 'Grilled Vegetables',
            description: 'Seasonal vegetables with balsamic glaze',
            price: 9.99,
            category: 'veggie',
            image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80',
            isVegetarian: true,
        },
        {
            id: 'caesar-salad',
            name: 'Caesar Salad',
            description: 'Crisp romaine with parmesan and croutons',
            price: 8.99,
            category: 'veggie',
            image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80',
            isVegetarian: true,
            isPopular: true,
        },
        {
            id: 'caprese-salad',
            name: 'Caprese Salad',
            description: 'Fresh mozzarella, tomatoes, and basil',
            price: 10.99,
            category: 'veggie',
            image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=800&q=80',
            isVegetarian: true,
        },

        // Drinks
        {
            id: 'fresh-lemonade',
            name: 'Fresh Lemonade',
            description: 'House-made lemonade with mint',
            price: 3.99,
            category: 'drinks',
            image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?w=800&q=80',
        },
        {
            id: 'iced-tea',
            name: 'Iced Tea',
            description: 'Refreshing sweet or unsweetened tea',
            price: 2.99,
            category: 'drinks',
            image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80',
        },
        {
            id: 'mango-smoothie',
            name: 'Mango Smoothie',
            description: 'Tropical mango blended with yogurt',
            price: 5.99,
            category: 'drinks',
            image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800&q=80',
            isPopular: true,
        },
        {
            id: 'cola',
            name: 'Soft Drinks',
            description: 'Coca-Cola, Sprite, or Fanta',
            price: 2.49,
            category: 'drinks',
            image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800&q=80',
        },
    ],
};
