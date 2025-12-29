const User = require('../models/User');

const initAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    
    if (!adminExists) {
      const admin = new User({
        name: 'Admin',
        email: process.env.DEFAULT_ADMIN_EMAIL || 'admin@inventory.com',
        password: process.env.DEFAULT_ADMIN_PASSWORD || 'admin123',
        role: 'admin',
      });

      await admin.save();
      console.log('✅ Default admin created:', admin.email);
    }
  } catch (error) {
    console.error('❌ Error creating default admin:', error.message);
  }
};

module.exports = initAdmin;

