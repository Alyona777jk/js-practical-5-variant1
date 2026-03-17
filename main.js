import { createUserManager } from './src/userManager.js';

const manager = createUserManager();

console.log("--- ПРАКТИЧНА РОБОТА 5: ОБ'ЄКТИ ---");

// Створення користувачів
const user1 = manager.createUser({ name: 'Ivan', email: 'ivan@gmail.com', role: 'admin' });
const user2 = manager.createUser({ name: 'Olena', email: 'olena@ukr.net' });

console.log("Користувачі створені:");
manager.getAllUsers().forEach(u => console.log(u.getInfo()));

// Перевірка isAdmin
console.log(`Чи є ${user1.name} адміном?`, user1.isAdmin());

// Оновлення
manager.updateUser(user1.id, { name: 'Ivan Master' });
console.log("Після оновлення:", manager.getUser(user1.id).name);

// Фільтрація
const admins = manager.getUsersByRole('admin');
console.log("Адміни в системі:", admins.length);
