-- ===========================================
-- SUPABASE SQL SCRIPTS FOR SMARTGOV PLUS
-- Run this in Supabase Dashboard > SQL Editor
-- ===========================================

-- 1. STUDENTS TABLE (PRN as Primary Key)
CREATE TABLE IF NOT EXISTS students (
    prn TEXT PRIMARY KEY,           -- e.g., PRN-2024-001
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    dob DATE,
    class TEXT,
    address TEXT,
    school_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. TEACHERS TABLE (TeacherID as Primary Key)
CREATE TABLE IF NOT EXISTS teachers (
    teacher_id TEXT PRIMARY KEY,    -- e.g., TCH-001
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    class_assign TEXT,
    subject TEXT,
    school_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Enable Row Level Security (RLS) - Required for Supabase
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;

-- 4. Create policies to allow all operations (for development)
-- WARNING: In production, you should create more restrictive policies

CREATE POLICY "Allow all operations on students" ON students
    FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on teachers" ON teachers
    FOR ALL USING (true) WITH CHECK (true);

-- ===========================================
-- DONE! Your tables are ready to use.
-- ===========================================
