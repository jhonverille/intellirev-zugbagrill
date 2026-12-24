// Fills an empty menu with the sample dishes from src/features/menu/data/menuData.ts.
// Run it with "npm run seed" (Node 22.18 or newer) and log in as an admin.
import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { collection, doc, getDocs, limit, query, writeBatch } from 'firebase/firestore/lite';
import app, { db } from '../src/lib/firebase.ts';
import { menuData } from '../src/features/menu/data/menuData.ts';

const askForLogin = async () => {
    let hideTyping = false;
    const output = new Writable({
        write(chunk, encoding, done) {
            if (!hideTyping) process.stdout.write(chunk, encoding);
            done();
        },
    });
    const prompt = createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY });

    const email = await prompt.question('Admin email: ');
    process.stdout.write('Password (hidden while you type): ');
    hideTyping = true;
    const password = await prompt.question('');
    prompt.close();
    process.stdout.write('\n');

    return { email, password };
};

const seed = async () => {
    const menu = collection(db, 'menuItems');

    const existing = await getDocs(query(menu, limit(1)));
    if (!existing.empty) {
        console.log('The menu already has dishes, so nothing was added.');
        return;
    }

    const { email, password } = await askForLogin();
    await signInWithEmailAndPassword(getAuth(app), email, password);

    const categoryLabels = Object.fromEntries(menuData.categories.map(({ id, label }) => [id, label]));

    // A batch adds every dish or none, so a failure can't leave half a menu.
    const batch = writeBatch(db);
    menuData.items.forEach(({ name, description, price, category, image, isPopular, isSpicy, isVegetarian }, order) => {
        batch.set(doc(menu), {
            name,
            description,
            price,
            category: categoryLabels[category],
            imageUrl: image,
            isAvailable: true,
            isPopular: Boolean(isPopular),
            isSpicy: Boolean(isSpicy),
            isVegetarian: Boolean(isVegetarian),
            order,
            createdAt: Date.now(),
        });
    });
    await batch.commit();

    console.log(`Added ${menuData.items.length} dishes.`);
};

try {
    await seed();
    process.exit(0);
} catch (error) {
    console.error('Nothing was added:', error.message);
    process.exit(1);
}
