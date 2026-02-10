// Firebase Storage Service for SmartGov Plus
import {
    ref,
    uploadBytes,
    uploadBytesResumable,
    getDownloadURL,
    deleteObject,
    listAll
} from 'firebase/storage';
import { storage } from './config';

// Upload a file
export const uploadFile = async (file, path) => {
    try {
        const storageRef = ref(storage, path);
        const snapshot = await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(snapshot.ref);
        return { success: true, url: downloadURL, path };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Upload file with progress tracking
export const uploadFileWithProgress = (file, path, onProgress) => {
    return new Promise((resolve, reject) => {
        const storageRef = ref(storage, path);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on('state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                if (onProgress) onProgress(progress);
            },
            (error) => {
                reject({ success: false, error: error.message });
            },
            async () => {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                resolve({ success: true, url: downloadURL, path });
            }
        );
    });
};

// Delete a file
export const deleteFile = async (path) => {
    try {
        const storageRef = ref(storage, path);
        await deleteObject(storageRef);
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// Get download URL for a file
export const getFileURL = async (path) => {
    try {
        const storageRef = ref(storage, path);
        const url = await getDownloadURL(storageRef);
        return { success: true, url };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// List all files in a directory
export const listFiles = async (path) => {
    try {
        const storageRef = ref(storage, path);
        const result = await listAll(storageRef);

        const files = await Promise.all(
            result.items.map(async (item) => {
                const url = await getDownloadURL(item);
                return { name: item.name, path: item.fullPath, url };
            })
        );

        return { success: true, files };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// ─── HELPER FUNCTIONS ────────────────────────────────────────────────────────

// Upload student document (TC, certificates, etc.)
export const uploadStudentDocument = async (studentId, file, documentType) => {
    const path = `students/${studentId}/documents/${documentType}_${Date.now()}_${file.name}`;
    return uploadFile(file, path);
};

// Upload school document
export const uploadSchoolDocument = async (schoolId, file, category) => {
    const path = `schools/${schoolId}/documents/${category}/${Date.now()}_${file.name}`;
    return uploadFile(file, path);
};

// Upload homework attachment
export const uploadHomeworkAttachment = async (classId, homeworkId, file) => {
    const path = `classes/${classId}/homework/${homeworkId}/${Date.now()}_${file.name}`;
    return uploadFile(file, path);
};

// Upload profile picture
export const uploadProfilePicture = async (userId, file) => {
    const path = `profiles/${userId}/avatar_${Date.now()}`;
    return uploadFile(file, path);
};
