class User {
  constructor(data) {
    this.id = data.id || null;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.email = data.email;
    this.phone = data.phone || null;
    this.userStatus = data.userStatus;
    this.createdAt = data.createdAt || null;
    this.updatedAt = data.updatedAt || null;
  }

  /**
   * Validate user data
   * @param {Object} data - User data to validate
   * @returns {Object} - { valid: boolean, errors: string[] }
   */
  static validate(data, isUpdate = false) {
    const errors = [];

    if (!data.firstName || typeof data.firstName !== 'string' || data.firstName.trim() === '') {
      errors.push('firstName is required and must be a non-empty string');
    }

    if (!data.lastName || typeof data.lastName !== 'string' || data.lastName.trim() === '') {
      errors.push('lastName is required and must be a non-empty string');
    }

    if (!data.email || typeof data.email !== 'string') {
      errors.push('email is required and must be a string');
    } else if (!this.isValidEmail(data.email)) {
      errors.push('email must be a valid email address');
    }

    if (data.phone && typeof data.phone !== 'string') {
      errors.push('phone must be a string');
    }

    if (!data.userStatus || typeof data.userStatus !== 'string' || data.userStatus.trim() === '') {
      errors.push('userStatus is required and must be a non-empty string');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Validate email format
   * @param {string} email 
   * @returns {boolean}
   */
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Convert to plain object
   * @returns {Object}
   */
  toJSON() {
    return {
      id: this.id,
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      phone: this.phone,
      userStatus: this.userStatus,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = User;
