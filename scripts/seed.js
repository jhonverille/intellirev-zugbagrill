import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// Config from src/lib/firebase.ts (manual copy for the script)
const firebaseConfig = {
    apiKey: "AIzaSyAV0zBDqrYTbqxJLZADkfri-EA_YX27fy0",
    authDomain: "zugba-grill-web.firebaseapp.com",
    projectId: "zugba-grill-web",
    storageBucket: "zugba-grill-web.firebasestorage.app",
    messagingSenderId: "498009391540",
    appId: "1:498009391540:web:b46fd51be84ea13fdab2e1"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const menuItems = [
    {
        name: 'Grilled Chicken',
        description: 'Tender chicken marinated in smoky spices, charred to perfection',
        price: 12.99,
        category: 'Grilled',
        imageUrl: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&q=80',
        isPopular: true,
        isAvailable: true,
        order: 0
    },
    {
        name: 'Beef Kebab',
        description: 'Succulent beef skewers with ember-grilled flavor',
        price: 15.99,
        category: 'Grilled',
        imageUrl: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=80',
        isSpicy: true,
        isAvailable: true,
        order: 1
    },
    {
        name: 'Crispy Wings',
        description: 'Golden fried chicken wings with signature sauce',
        price: 10.99,
        category: 'Crunchy',
        imageUrl: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&q=80',
        isPopular: true,
        isSpicy: true,
        isAvailable: true,
        order: 2
    },
    {
        name: 'Mango Smoothie',
        description: 'Tropical mango blended with yogurt',
        price: 5.99,
        category: 'Drinks',
        imageUrl: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800&q=80',
        isPopular: true,
        isAvailable: true,
        order: 3
    }
];

async function seed() {
    console.log("Starting seed...");
    for (const item of menuItems) {
        try {
            const docRef = await addDoc(collection(db, "menuItems"), {
                ...item,
                createdAt: Date.now()
            });
            console.log("Added item with ID: ", docRef.id);
        } catch (e) {
            console.error("Error adding document: ", e);
        }
    }
    console.log("Seed complete!");
    process.exit(0);
}

seed();
