// Supabase Database Service for SmartGov Plus
// Handles CRUD operations for students and teachers tables
import { supabase } from './config';

// ============ STUDENT OPERATIONS ============

// Add a new student (PRN as primary key)
export const addStudent = async (studentData) => {
    try {
        const { data, error } = await supabase
            .from('students')
            .insert([{
                prn: studentData.prn,
                name: studentData.name,
                email: studentData.email || null,
                phone: studentData.phone || null,
                dob: studentData.dob || null,
                class: studentData.class || null,
                address: studentData.address || null,
                fees: studentData.fees || null,
                school_id: studentData.schoolId || null
            }])
            .select();

        if (error) throw error;
        return { success: true, data: data[0] };
    } catch (error) {
        console.error('Error adding student:', error.message);
        return { success: false, error: error.message };
    }
};

// Get student by PRN
export const getStudent = async (prn) => {
    try {
        const { data, error } = await supabase
            .from('students')
            .select('*')
            .eq('prn', prn)
            .single();

        if (error) throw error;
        return { success: true, data };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Get all students
export const getAllStudents = async () => {
    try {
        const { data, error } = await supabase
            .from('students')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return { success: true, data };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Update student
export const updateStudent = async (prn, updates) => {
    try {
        const { data, error } = await supabase
            .from('students')
            .update(updates)
            .eq('prn', prn)
            .select();

        if (error) throw error;
        return { success: true, data: data[0] };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Delete student
export const deleteStudent = async (prn) => {
    try {
        const { error } = await supabase
            .from('students')
            .delete()
            .eq('prn', prn);

        if (error) throw error;
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ============ TEACHER OPERATIONS ============

// Add a new teacher (teacher_id as primary key)
export const addTeacher = async (teacherData) => {
    try {
        const { data, error } = await supabase
            .from('teachers')
            .insert([{
                teacher_id: teacherData.teacherId,
                name: teacherData.name,
                email: teacherData.email,
                class_assign: teacherData.assignedClass || null,
                subject: teacherData.subject || null,
                annual_salary: teacherData.annualSalary || null,
                school_id: teacherData.schoolId || null
            }])
            .select();

        if (error) throw error;
        return { success: true, data: data[0] };
    } catch (error) {
        console.error('Error adding teacher:', error.message);
        return { success: false, error: error.message };
    }
};

// Get teacher by ID
export const getTeacher = async (teacherId) => {
    try {
        const { data, error } = await supabase
            .from('teachers')
            .select('*')
            .eq('teacher_id', teacherId)
            .single();

        if (error) throw error;
        return { success: true, data };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Get all teachers
export const getAllTeachers = async () => {
    try {
        const { data, error } = await supabase
            .from('teachers')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return { success: true, data };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Update teacher
export const updateTeacher = async (teacherId, updates) => {
    try {
        const { data, error } = await supabase
            .from('teachers')
            .update(updates)
            .eq('teacher_id', teacherId)
            .select();

        if (error) throw error;
        return { success: true, data: data[0] };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Delete teacher
export const deleteTeacher = async (teacherId) => {
    try {
        const { error } = await supabase
            .from('teachers')
            .delete()
            .eq('teacher_id', teacherId);

        if (error) throw error;
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};
