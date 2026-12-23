export type MenuCategory = 'grilled' | 'crunchy' | 'veggie' | 'drinks';

export interface MenuData {
    categories: {
        id: MenuCategory;
        label: string;
        description: string;
    }[];
    items: {
        id: string;
        name: string;
        description: string;
        price: number;
        category: MenuCategory;
        image: string;
        isPopular?: boolean;
        isSpicy?: boolean;
        isVegetarian?: boolean;
    }[];
}

export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
    isAvailable: boolean;
    order: number;
    createdAt: number;
    isPopular?: boolean;
    isSpicy?: boolean;
    isVegetarian?: boolean;
}

export type NewMenuItem = Omit<MenuItem, 'id' | 'createdAt'>;
