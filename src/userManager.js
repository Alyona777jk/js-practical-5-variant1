/**
 * Створює об'єкт користувача
 */
export const createUserObject = (data) => {
  const { id, name, email, role = 'user' } = data;
  
  // Валідація email (проста)
  if (!email.includes('@')) throw new Error('Invalid email');

  return {
    id,
    name,
    email,
    role,
    createdAt: new Date(),
    
    getInfo() {
      return `[${this.role.toUpperCase()}] ${this.name} (${this.email})`;
    },
    
    isAdmin() {
      return this.role === 'admin';
    }
  };
};

/**
 * UserManager з використанням замикання для приватного сховища
 */
export const createUserManager = () => {
  // Приватне сховище (доступне тільки через методи менеджера)
  let users = [];

  return {
    createUser(data) {
      const newUser = createUserObject({ ...data, id: Date.now() });
      users = [...users, newUser]; // Immutable push
      return newUser;
    },

    getUser(id) {
      return users.find(u => u.id === id);
    },

    updateUser(id, newData) {
      users = users.map(u => 
        u.id === id ? { ...u, ...newData, id } : u
      );
      return this.getUser(id);
    },

    deleteUser(id) {
      const exists = users.some(u => u.id === id);
      users = users.filter(u => u.id !== id);
      return exists;
    },

    getAllUsers() {
      return [...users]; // Повертаємо копію масиву
    },

    getUsersByRole(role) {
      return users.filter(u => u.role === role);
    }
  };
};
