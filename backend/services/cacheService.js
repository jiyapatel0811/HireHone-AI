import NodeCache from 'node-cache';
import crypto from 'crypto';

// 🚀 Simulating a Redis instance (Cache lasts for 24 hours)
const aiCache = new NodeCache({ stdTTL: 86400 }); 

export const generateCacheKey = (pdfBase64, jobRole) => {
    // We create a unique SHA-256 cryptographic hash of the PDF and Job Role.
    // If the exact same PDF is uploaded for the exact same job, the hashes match perfectly.
    const dataToHash = `${pdfBase64}-${jobRole}`;
    return crypto.createHash('sha256').update(dataToHash).digest('hex');
};

export const getFromCache = (key) => {
    return aiCache.get(key);
};

export const saveToCache = (key, data) => {
    aiCache.set(key, data);
};