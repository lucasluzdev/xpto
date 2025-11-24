const db = require('../db');
const User = require('../models/User');

class UserService {
  /**
   * Create a new user
   * @param {Object} userData - User data
   * @returns {Promise<User>}
   */
  static createUser(userData) {
    return new Promise((resolve, reject) => {
      const validation = User.validate(userData);
      if (!validation.valid) {
        return reject({ 
          status: 400, 
          message: validation.errors.join(', ') 
        });
      }

      const sql = `INSERT INTO users (firstName, lastName, email, phone, userStatus) 
                   VALUES (?, ?, ?, ?, ?)`;

      db.run(
        sql,
        [userData.firstName, userData.lastName, userData.email, userData.phone, userData.userStatus],
        function(err) {
          if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
              return reject({ status: 409, message: 'Email already exists' });
            }
            return reject({ status: 500, message: err.message });
          }

          const newUser = new User({
            id: this.lastID,
            ...userData
          });

          resolve(newUser);
        }
      );
    });
  }

  /**
   * Get all users
   * @returns {Promise<Array<User>>}
   
  static getAllUsers() {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM users';

      db.all(sql, [], (err, rows) => {
        if (err) {
          return reject({ status: 500, message: err.message });
        }

        const users = rows.map(row => new User(row));
        resolve(users);
      });
    });
  }
    */

  /**
   * Get user by ID
   * @param {number} id - User ID
   * @returns {Promise<User>}
   */
  static getUserById(id) {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM users WHERE id = ?';

      db.get(sql, [id], (err, row) => {
        if (err) {
          return reject({ status: 500, message: err.message });
        }
        if (!row) {
          return reject({ status: 404, message: 'User not found' });
        }

        const user = new User(row);
        resolve(user);
      });
    });
  }

  /**
   * Update user by ID
   * @param {number} id - User ID
   * @param {Object} userData - Updated user data
   * @returns {Promise<User>}
   */
  static updateUser(id, userData) {
    return new Promise((resolve, reject) => {
      const validation = User.validate(userData, true);
      if (!validation.valid) {
        return reject({ 
          status: 400, 
          message: validation.errors.join(', ') 
        });
      }

      const sql = `UPDATE users 
                   SET firstName = ?, lastName = ?, email = ?, phone = ?, userStatus = ?, 
                       updatedAt = CURRENT_TIMESTAMP
                   WHERE id = ?`;

      db.run(
        sql,
        [userData.firstName, userData.lastName, userData.email, userData.phone, userData.userStatus, id],
        function(err) {
          if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
              return reject({ status: 409, message: 'Email already exists' });
            }
            return reject({ status: 500, message: err.message });
          }

          if (this.changes === 0) {
            return reject({ status: 404, message: 'User not found' });
          }

          // Fetch the updated user
          UserService.getUserById(id)
            .then(user => resolve(user))
            .catch(err => reject(err));
        }
      );
    });
  }

  /**
   * Delete user by ID
   * @param {number} id - User ID
   * @returns {Promise<Object>}
   */
  static deleteUser(id) {
    return new Promise((resolve, reject) => {
      const sql = 'DELETE FROM users WHERE id = ?';

      db.run(sql, [id], function(err) {
        if (err) {
          return reject({ status: 500, message: err.message });
        }

        if (this.changes === 0) {
          return reject({ status: 404, message: 'User not found' });
        }

        resolve({ id: parseInt(id), message: 'User deleted successfully' });
      });
    });
  }
}

module.exports = UserService;
