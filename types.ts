
export type GenerationStatus = 'idle' | 'processing' | 'success' | 'error' | 'polling';

export interface ImageResult {
    id: string;
    prompt: string;
    base64: string;
    status: 'success' | 'error';
    error?: string;
}

export interface VideoResult {
    id: string;
    prompt: string;
    videoUrl?: string;
    status: 'success' | 'error' | 'processing';
    error?: string;
}

// These are declared here because they are used in the component props, but
// they belong to the JSZip and FileSaver libraries loaded via CDN.
declare global {
    const JSZip: any;
    const saveAs: (blob: Blob, filename: string) => void;
}
