// Firestore Database Service for SmartGov Plus
import {
    collection,
    doc,
    addDoc,
    setDoc,
    getDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    onSnapshot
} from 'firebase/firestore';
import { db } from './config';

// ─── STUDENTS ────────────────────────────────────────────────────────────────

export const addStudent = async (studentData) => {
    try {
        const docRef = await addDoc(collection(db, 'students'), {
            ...studentData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getStudents = async (filters = {}) => {
    try {
        let q = collection(db, 'students');

        if (filters.classId) {
            q = query(q, where('classId', '==', filters.classId));
        }
        if (filters.schoolId) {
            q = query(q, where('schoolId', '==', filters.schoolId));
        }

        const snapshot = await getDocs(q);
        const students = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: students };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getStudent = async (studentId) => {
    try {
        const docSnap = await getDoc(doc(db, 'students', studentId));
        if (docSnap.exists()) {
            return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
        }
        return { success: false, error: 'Student not found' };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const updateStudent = async (studentId, data) => {
    try {
        await updateDoc(doc(db, 'students', studentId), {
            ...data,
            updatedAt: new Date().toISOString()
        });
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── TEACHERS ────────────────────────────────────────────────────────────────

export const addTeacher = async (teacherData) => {
    try {
        const docRef = await addDoc(collection(db, 'teachers'), {
            ...teacherData,
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getTeachers = async (schoolId) => {
    try {
        const q = schoolId
            ? query(collection(db, 'teachers'), where('schoolId', '==', schoolId))
            : collection(db, 'teachers');
        const snapshot = await getDocs(q);
        const teachers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: teachers };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── CLASSES ─────────────────────────────────────────────────────────────────

export const addClass = async (classData) => {
    try {
        const docRef = await addDoc(collection(db, 'classes'), {
            ...classData,
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getClasses = async (filters = {}) => {
    try {
        let q = collection(db, 'classes');

        if (filters.teacherId) {
            q = query(q, where('teacherId', '==', filters.teacherId));
        }
        if (filters.schoolId) {
            q = query(q, where('schoolId', '==', filters.schoolId));
        }

        const snapshot = await getDocs(q);
        const classes = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: classes };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── ATTENDANCE ──────────────────────────────────────────────────────────────

export const markAttendance = async (attendanceData) => {
    try {
        const docRef = await addDoc(collection(db, 'attendance'), {
            ...attendanceData,
            date: new Date().toISOString().split('T')[0],
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getAttendance = async (studentId, dateRange = {}) => {
    try {
        let q = query(collection(db, 'attendance'), where('studentId', '==', studentId));

        if (dateRange.start) {
            q = query(q, where('date', '>=', dateRange.start));
        }
        if (dateRange.end) {
            q = query(q, where('date', '<=', dateRange.end));
        }

        const snapshot = await getDocs(q);
        const attendance = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: attendance };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── HOMEWORK ────────────────────────────────────────────────────────────────

export const addHomework = async (homeworkData) => {
    try {
        const docRef = await addDoc(collection(db, 'homework'), {
            ...homeworkData,
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getHomework = async (classId) => {
    try {
        const q = query(
            collection(db, 'homework'),
            where('classId', '==', classId),
            orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        const homework = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: homework };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── REQUESTS (Leave, TC, etc.) ──────────────────────────────────────────────

export const createRequest = async (requestData) => {
    try {
        const docRef = await addDoc(collection(db, 'requests'), {
            ...requestData,
            status: 'pending',
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getRequests = async (filters = {}) => {
    try {
        let q = collection(db, 'requests');

        if (filters.studentId) {
            q = query(q, where('studentId', '==', filters.studentId));
        }
        if (filters.schoolId) {
            q = query(q, where('schoolId', '==', filters.schoolId));
        }
        if (filters.status) {
            q = query(q, where('status', '==', filters.status));
        }

        const snapshot = await getDocs(q);
        const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: requests };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const updateRequest = async (requestId, status, response = '') => {
    try {
        await updateDoc(doc(db, 'requests', requestId), {
            status,
            response,
            updatedAt: new Date().toISOString()
        });
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── NOTICES ─────────────────────────────────────────────────────────────────

export const addNotice = async (noticeData) => {
    try {
        const docRef = await addDoc(collection(db, 'notices'), {
            ...noticeData,
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getNotices = async (schoolId) => {
    try {
        const q = query(
            collection(db, 'notices'),
            where('schoolId', '==', schoolId),
            orderBy('createdAt', 'desc'),
            limit(20)
        );
        const snapshot = await getDocs(q);
        const notices = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: notices };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── REPORT CARDS ────────────────────────────────────────────────────────────

export const addReportCard = async (reportData) => {
    try {
        const docRef = await addDoc(collection(db, 'reportCards'), {
            ...reportData,
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getReportCards = async (studentId) => {
    try {
        const q = query(
            collection(db, 'reportCards'),
            where('studentId', '==', studentId),
            orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        const reports = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: reports };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── EVENTS ──────────────────────────────────────────────────────────────────

export const addEvent = async (eventData) => {
    try {
        const docRef = await addDoc(collection(db, 'events'), {
            ...eventData,
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getEvents = async (schoolId) => {
    try {
        const q = query(
            collection(db, 'events'),
            where('schoolId', '==', schoolId),
            orderBy('date', 'asc')
        );
        const snapshot = await getDocs(q);
        const events = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: events };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── DOCUMENTS ───────────────────────────────────────────────────────────────

export const addDocument = async (documentData) => {
    try {
        const docRef = await addDoc(collection(db, 'documents'), {
            ...documentData,
            createdAt: new Date().toISOString()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const getDocuments = async (filters = {}) => {
    try {
        let q = collection(db, 'documents');

        if (filters.category) {
            q = query(q, where('category', '==', filters.category));
        }
        if (filters.schoolId) {
            q = query(q, where('schoolId', '==', filters.schoolId));
        }

        const snapshot = await getDocs(q);
        const documents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return { success: true, data: documents };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── REAL-TIME LISTENERS ─────────────────────────────────────────────────────

export const subscribeToRequests = (schoolId, callback) => {
    const q = query(
        collection(db, 'requests'),
        where('schoolId', '==', schoolId),
        where('status', '==', 'pending')
    );
    return onSnapshot(q, (snapshot) => {
        const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(requests);
    });
};

export const subscribeToNotices = (schoolId, callback) => {
    const q = query(
        collection(db, 'notices'),
        where('schoolId', '==', schoolId),
        orderBy('createdAt', 'desc'),
        limit(10)
    );
    return onSnapshot(q, (snapshot) => {
        const notices = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(notices);
    });
};
