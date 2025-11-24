const UserService = require('../services/userService');

class UserController {
  /**
   * Create a new user
   */
  static async createUser(req, res) {
    try {
      const user = await UserService.createUser(req.body);
      res.status(201).json(user.toJSON());
    } catch (error) {
      res.status(error.status || 500).json({ error: error.message });
    }
  }

  /**
   * Get all users
   
  static async getAllUsers(req, res) {
    try {
      const users = await UserService.getAllUsers();
      res.json({ 
        users: users.map(user => user.toJSON()), 
        count: users.length 
      });
    } catch (error) {
      res.status(error.status || 500).json({ error: error.message });
    }
  }
    */

  /**
   * Get user by ID
   */
  static async getUserById(req, res) {
    try {
      const user = await UserService.getUserById(req.params.id);
      res.json(user.toJSON());
    } catch (error) {
      res.status(error.status || 500).json({ error: error.message });
    }
  }

  /**
   * Update user by ID
   */
  static async updateUser(req, res) {
    try {
      const user = await UserService.updateUser(req.params.id, req.body);
      res.json({
        ...user.toJSON(),
        message: 'User updated successfully'
      });
    } catch (error) {
      res.status(error.status || 500).json({ error: error.message });
    }
  }

  /**
   * Delete user by ID
   */
  static async deleteUser(req, res) {
    try {
      const result = await UserService.deleteUser(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(error.status || 500).json({ error: error.message });
    }
  }
}

module.exports = UserController;
