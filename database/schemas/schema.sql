-- MathWarrior Database Schema
-- PostgreSQL 14+

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS AND AUTHENTICATION
-- ============================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('student', 'parent', 'teacher', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT true,
    email_verified BOOLEAN DEFAULT false,
    verification_token VARCHAR(255),
    reset_token VARCHAR(255),
    reset_token_expiry TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- ============================================
-- STUDENT PROFILES
-- ============================================

CREATE TABLE student_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    display_name VARCHAR(100) NOT NULL,
    grade_level VARCHAR(20) NOT NULL, -- 'pre-k', 'k', '1', '2', ... '12'
    date_of_birth DATE,
    avatar_id VARCHAR(100),
    avatar_customization JSONB DEFAULT '{}',
    current_level INTEGER DEFAULT 1,
    total_xp BIGINT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Learning preferences
    learning_style VARCHAR(50), -- 'visual', 'auditory', 'kinesthetic', 'mixed'
    accessibility_settings JSONB DEFAULT '{}',
    language_preference VARCHAR(10) DEFAULT 'en',

    -- Engagement metrics
    total_time_spent INTEGER DEFAULT 0, -- seconds
    problems_solved INTEGER DEFAULT 0,
    current_streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    last_activity_date DATE
);

CREATE INDEX idx_student_profiles_user_id ON student_profiles(user_id);
CREATE INDEX idx_student_profiles_grade_level ON student_profiles(grade_level);

-- ============================================
-- PARENT-STUDENT RELATIONSHIPS
-- ============================================

CREATE TABLE parent_student_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    parent_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    student_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    relationship VARCHAR(50), -- 'parent', 'guardian', 'tutor'
    approved BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(parent_user_id, student_user_id)
);

-- ============================================
-- TEACHER-STUDENT RELATIONSHIPS
-- ============================================

CREATE TABLE classrooms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    teacher_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(200) NOT NULL,
    grade_level VARCHAR(20),
    school_name VARCHAR(200),
    class_code VARCHAR(20) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true
);

CREATE TABLE classroom_students (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    classroom_id UUID REFERENCES classrooms(id) ON DELETE CASCADE,
    student_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true,
    UNIQUE(classroom_id, student_user_id)
);

-- ============================================
-- CURRICULUM AND CONTENT
-- ============================================

CREATE TABLE curriculum_standards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) UNIQUE NOT NULL, -- e.g., 'CCSS.MATH.1.OA.A.1'
    grade_level VARCHAR(20) NOT NULL,
    domain VARCHAR(100) NOT NULL, -- 'Number Operations', 'Algebra', 'Geometry', etc.
    description TEXT NOT NULL,
    parent_standard_id UUID REFERENCES curriculum_standards(id),
    difficulty_level INTEGER, -- 1-10 scale
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_curriculum_standards_code ON curriculum_standards(code);
CREATE INDEX idx_curriculum_standards_grade ON curriculum_standards(grade_level);
CREATE INDEX idx_curriculum_standards_domain ON curriculum_standards(domain);

CREATE TABLE math_concepts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    grade_level VARCHAR(20) NOT NULL,
    domain VARCHAR(100) NOT NULL,
    difficulty INTEGER NOT NULL, -- 1-10
    prerequisite_concepts JSONB DEFAULT '[]', -- Array of concept IDs
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE math_problems (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    concept_id UUID REFERENCES math_concepts(id),
    standard_id UUID REFERENCES curriculum_standards(id),
    problem_type VARCHAR(50) NOT NULL, -- 'multiple_choice', 'fill_in', 'drag_drop', 'draw', etc.
    difficulty INTEGER NOT NULL, -- 1-10
    question_text TEXT NOT NULL,
    question_data JSONB, -- Additional data for rendering (images, graphs, etc.)
    correct_answer JSONB NOT NULL,
    possible_answers JSONB, -- For multiple choice
    hints JSONB DEFAULT '[]',
    explanation TEXT,
    estimated_time INTEGER, -- seconds
    tags VARCHAR(100)[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    is_active BOOLEAN DEFAULT true
);

CREATE INDEX idx_math_problems_concept ON math_problems(concept_id);
CREATE INDEX idx_math_problems_difficulty ON math_problems(difficulty);

-- ============================================
-- GAMES
-- ============================================

CREATE TABLE games (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    min_grade_level VARCHAR(20) NOT NULL,
    max_grade_level VARCHAR(20) NOT NULL,
    game_type VARCHAR(50) NOT NULL, -- 'adventure', 'puzzle', 'battle', 'simulation', etc.
    thumbnail_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE game_levels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    game_id UUID REFERENCES games(id) ON DELETE CASCADE,
    level_number INTEGER NOT NULL,
    name VARCHAR(200),
    description TEXT,
    concepts JSONB NOT NULL, -- Array of concept IDs
    difficulty INTEGER NOT NULL,
    min_problems INTEGER DEFAULT 5,
    max_problems INTEGER DEFAULT 10,
    xp_reward INTEGER NOT NULL,
    unlock_requirements JSONB, -- Prerequisites
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(game_id, level_number)
);

-- ============================================
-- STUDENT PROGRESS
-- ============================================

CREATE TABLE student_concept_mastery (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    concept_id UUID REFERENCES math_concepts(id) ON DELETE CASCADE,
    mastery_level DECIMAL(3,2) DEFAULT 0.00, -- 0.00 to 1.00
    attempts INTEGER DEFAULT 0,
    correct_attempts INTEGER DEFAULT 0,
    last_attempted TIMESTAMP,
    first_attempted TIMESTAMP,
    time_to_mastery INTEGER, -- seconds from first attempt to mastery
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, concept_id)
);

CREATE INDEX idx_mastery_student ON student_concept_mastery(student_id);
CREATE INDEX idx_mastery_concept ON student_concept_mastery(concept_id);
CREATE INDEX idx_mastery_level ON student_concept_mastery(mastery_level);

CREATE TABLE student_problem_attempts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    problem_id UUID REFERENCES math_problems(id) ON DELETE CASCADE,
    game_id UUID REFERENCES games(id),
    attempt_number INTEGER NOT NULL,
    is_correct BOOLEAN NOT NULL,
    student_answer JSONB NOT NULL,
    time_taken INTEGER, -- seconds
    hints_used INTEGER DEFAULT 0,
    attempted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Context
    session_id UUID,
    device_type VARCHAR(50),

    -- Advanced analytics
    interaction_data JSONB, -- Mouse movements, pauses, etc.
    confidence_score DECIMAL(3,2) -- AI-estimated student confidence
);

CREATE INDEX idx_attempts_student ON student_problem_attempts(student_id);
CREATE INDEX idx_attempts_problem ON student_problem_attempts(problem_id);
CREATE INDEX idx_attempts_session ON student_problem_attempts(session_id);
CREATE INDEX idx_attempts_timestamp ON student_problem_attempts(attempted_at);

CREATE TABLE student_game_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    game_id UUID REFERENCES games(id) ON DELETE CASCADE,
    current_level INTEGER DEFAULT 1,
    levels_completed INTEGER DEFAULT 0,
    total_xp_earned INTEGER DEFAULT 0,
    total_time_played INTEGER DEFAULT 0, -- seconds
    last_played TIMESTAMP,
    game_state JSONB DEFAULT '{}', -- Save game data
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, game_id)
);

-- ============================================
-- ACHIEVEMENTS AND REWARDS
-- ============================================

CREATE TABLE badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL, -- 'skill_mastery', 'engagement', 'challenge', 'growth_mindset', 'special_event'
    tier VARCHAR(20), -- 'bronze', 'silver', 'gold', 'platinum', 'legendary'
    icon_url VARCHAR(500),
    unlock_criteria JSONB NOT NULL,
    rarity DECIMAL(3,2), -- 0.00 to 1.00 (lower = more rare)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE student_badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    badge_id UUID REFERENCES badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    progress_data JSONB, -- For multi-step badges
    UNIQUE(student_id, badge_id)
);

CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    xp_reward INTEGER DEFAULT 0,
    unlock_criteria JSONB NOT NULL,
    is_secret BOOLEAN DEFAULT false, -- Hidden until earned
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE student_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, achievement_id)
);

-- ============================================
-- SCORING AND CURRENCY
-- ============================================

CREATE TABLE student_currency (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    currency_type VARCHAR(50) NOT NULL, -- 'math_gems', 'knowledge_coins', 'star_tokens'
    amount INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, currency_type)
);

CREATE TABLE currency_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    currency_type VARCHAR(50) NOT NULL,
    amount INTEGER NOT NULL, -- Positive for earning, negative for spending
    reason VARCHAR(100) NOT NULL,
    reference_id UUID, -- Reference to problem, purchase, etc.
    balance_after INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_student ON currency_transactions(student_id);
CREATE INDEX idx_transactions_timestamp ON currency_transactions(created_at);

-- ============================================
-- LEADERBOARDS
-- ============================================

CREATE TABLE leaderboards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    type VARCHAR(50) NOT NULL, -- 'global', 'classroom', 'school', 'friend_group'
    metric VARCHAR(50) NOT NULL, -- 'xp', 'problems_solved', 'concepts_mastered', 'improvement'
    time_period VARCHAR(50) NOT NULL, -- 'daily', 'weekly', 'monthly', 'all_time'
    scope_id UUID, -- classroom_id, school_id, or NULL for global
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE leaderboard_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    leaderboard_id UUID REFERENCES leaderboards(id) ON DELETE CASCADE,
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    rank INTEGER NOT NULL,
    score BIGINT NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(leaderboard_id, student_id, period_start)
);

CREATE INDEX idx_leaderboard_entries_rank ON leaderboard_entries(leaderboard_id, rank);

-- ============================================
-- SOCIAL FEATURES
-- ============================================

CREATE TABLE friendships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id_1 UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    student_id_2 UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL, -- 'pending', 'approved', 'rejected'
    requested_by UUID NOT NULL,
    approved_by_parent BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id_1, student_id_2),
    CHECK (student_id_1 < student_id_2) -- Ensure consistent ordering
);

-- ============================================
-- AI AND ADAPTIVE LEARNING
-- ============================================

CREATE TABLE student_learning_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE UNIQUE,

    -- Cognitive profile
    working_memory_score DECIMAL(3,2), -- 0.00 to 1.00
    processing_speed_score DECIMAL(3,2),
    pattern_recognition_score DECIMAL(3,2),
    problem_solving_approach VARCHAR(50), -- 'analytical', 'intuitive', 'visual', 'trial_error'

    -- Learning characteristics
    optimal_difficulty DECIMAL(3,2) DEFAULT 0.75, -- Sweet spot for flow state
    optimal_session_length INTEGER DEFAULT 900, -- seconds
    best_time_of_day VARCHAR(20), -- 'morning', 'afternoon', 'evening'
    response_to_hints VARCHAR(50), -- 'helpful', 'dependency', 'ignored'

    -- Behavioral patterns
    persistence_score DECIMAL(3,2), -- How many attempts before giving up
    help_seeking_behavior VARCHAR(50), -- 'appropriate', 'excessive', 'reluctant'
    error_pattern_analysis JSONB,

    -- Emotional indicators
    math_anxiety_level DECIMAL(3,2), -- 0.00 (none) to 1.00 (severe)
    confidence_trend VARCHAR(20), -- 'increasing', 'stable', 'decreasing'
    frustration_threshold DECIMAL(3,2),

    -- AI model data
    learning_rate_coefficient DECIMAL(5,4),
    knowledge_graph JSONB, -- Bayesian network of concept understanding
    predicted_mastery_dates JSONB,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE adaptive_recommendations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    recommendation_type VARCHAR(50) NOT NULL, -- 'next_concept', 'review', 'challenge', 'game'
    target_id UUID, -- concept_id, problem_id, or game_id
    confidence_score DECIMAL(3,2) NOT NULL,
    reasoning TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    accepted BOOLEAN,
    outcome_score DECIMAL(3,2) -- How well did the recommendation work
);

-- ============================================
-- SESSIONS AND ANALYTICS
-- ============================================

CREATE TABLE learning_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP,
    duration INTEGER, -- seconds
    problems_attempted INTEGER DEFAULT 0,
    problems_correct INTEGER DEFAULT 0,
    xp_earned INTEGER DEFAULT 0,
    concepts_practiced JSONB,
    games_played JSONB,
    device_type VARCHAR(50),
    browser VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sessions_student ON learning_sessions(student_id);
CREATE INDEX idx_sessions_start_time ON learning_sessions(start_time);

-- ============================================
-- CONTENT CREATION (Teacher/Admin)
-- ============================================

CREATE TABLE custom_problems (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_by UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200),
    problem_data JSONB NOT NULL, -- Full problem structure
    is_public BOOLEAN DEFAULT false,
    times_used INTEGER DEFAULT 0,
    average_rating DECIMAL(2,1),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE custom_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    classroom_id UUID REFERENCES classrooms(id) ON DELETE CASCADE,
    teacher_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    problem_ids JSONB NOT NULL, -- Array of problem IDs
    due_date TIMESTAMP,
    xp_reward INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true
);

CREATE TABLE assignment_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assignment_id UUID REFERENCES custom_assignments(id) ON DELETE CASCADE,
    student_id UUID REFERENCES student_profiles(id) ON DELETE CASCADE,
    submitted_at TIMESTAMP,
    score DECIMAL(5,2),
    time_taken INTEGER, -- seconds
    feedback TEXT,
    UNIQUE(assignment_id, student_id)
);

-- ============================================
-- NOTIFICATIONS AND MESSAGING
-- ============================================

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- 'achievement', 'message', 'reminder', 'alert'
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    data JSONB,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);
CREATE INDEX idx_notifications_created ON notifications(created_at);

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply update trigger to relevant tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_student_profiles_updated_at BEFORE UPDATE ON student_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_student_concept_mastery_updated_at BEFORE UPDATE ON student_concept_mastery
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_student_game_progress_updated_at BEFORE UPDATE ON student_game_progress
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Maintain student statistics
CREATE OR REPLACE FUNCTION update_student_stats()
RETURNS TRIGGER AS $$
BEGIN
    -- Update problems_solved count
    UPDATE student_profiles
    SET problems_solved = problems_solved + 1,
        last_activity_date = CURRENT_DATE
    WHERE id = NEW.student_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_student_stats
AFTER INSERT ON student_problem_attempts
FOR EACH ROW
WHEN (NEW.is_correct = true)
EXECUTE FUNCTION update_student_stats();
