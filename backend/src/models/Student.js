const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'user_id'
  },
  displayName: {
    type: DataTypes.STRING(100),
    allowNull: false,
    field: 'display_name'
  },
  gradeLevel: {
    type: DataTypes.STRING(20),
    allowNull: false,
    field: 'grade_level'
  },
  dateOfBirth: {
    type: DataTypes.DATEONLY,
    field: 'date_of_birth'
  },
  avatarId: {
    type: DataTypes.STRING(100),
    field: 'avatar_id'
  },
  avatarCustomization: {
    type: DataTypes.JSONB,
    defaultValue: {},
    field: 'avatar_customization'
  },
  currentLevel: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    field: 'current_level'
  },
  totalXp: {
    type: DataTypes.BIGINT,
    defaultValue: 0,
    field: 'total_xp'
  },
  learningStyle: {
    type: DataTypes.STRING(50),
    field: 'learning_style'
  },
  accessibilitySettings: {
    type: DataTypes.JSONB,
    defaultValue: {},
    field: 'accessibility_settings'
  },
  languagePreference: {
    type: DataTypes.STRING(10),
    defaultValue: 'en',
    field: 'language_preference'
  },
  totalTimeSpent: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'total_time_spent'
  },
  problemsSolved: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'problems_solved'
  },
  currentStreak: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'current_streak'
  },
  longestStreak: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'longest_streak'
  },
  lastActivityDate: {
    type: DataTypes.DATEONLY,
    field: 'last_activity_date'
  },
  createdAt: {
    type: DataTypes.DATE,
    field: 'created_at'
  },
  updatedAt: {
    type: DataTypes.DATE,
    field: 'updated_at'
  }
}, {
  tableName: 'student_profiles',
  timestamps: true,
  underscored: true
});

module.exports = Student;
