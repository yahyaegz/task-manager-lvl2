require('dotenv').config();
const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        logging: false,
    }
);

// Define Models
const User = sequelize.define('User', {
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            notEmpty: true,
            len: [3, 30] // Minimum 3, Maximum 30 characters
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [6, 100] // Minimum 6 characters for security
        }
    },
    role: {
        type: DataTypes.ENUM('user', 'admin'),
        defaultValue: 'user',
        allowNull: false
    }
}, {
    indexes: [
        {
            unique: true,
            fields: ['username']
        }
    ]
});

const Task = sequelize.define('Task', {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [1, 200]
        }
    },
    completed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    dueDate: {
        type: DataTypes.DATE,
        allowNull: true
    },
    priority: {
        type: DataTypes.ENUM('low', 'medium', 'high'),
        defaultValue: 'medium',
        allowNull: false
    }
}, {
    indexes: [
        {
            fields: ['userId']
        },
        {
            fields: ['userId', 'createdAt']
        }
    ]
});

// Relationships
User.hasMany(Task, { foreignKey: { name: 'userId', allowNull: false }, as: 'tasks' });
Task.belongsTo(User, { foreignKey: { name: 'userId', allowNull: false }, as: 'user' });

// Initialize Database
const initDb = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connected to PostgreSQL with Sequelize successfully.');
        await sequelize.sync({ alter: true }); // Automatically creates/updates tables
        console.log('Database tables ensured');
    } catch (err) {
        console.error('Database connection error:', err.message);
        console.log('NOTE: Please ensure PostgreSQL is running and credentials in .env are correct.');
    }
};

initDb();

module.exports = { sequelize, User, Task };
