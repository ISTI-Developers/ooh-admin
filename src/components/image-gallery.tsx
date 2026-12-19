/* eslint-disable react-hooks/exhaustive-deps */
import { useSiteFiles, useUploadFile } from '@/hooks/use-uploads';
import { cn } from 'cn';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ImageUp, Loader2, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react'

interface ImageGalleryProps {
    site_id: number;
    site_code: string;
    children: ReactNode;
    className?: string
}
function ImageGallery({ site_id, site_code, children, className }: ImageGalleryProps) {
    const { data: files = [], isLoading, isError } = useSiteFiles(site_id)
    const { mutate: uploadFile, isPending } = useUploadFile();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const handleUpload = async (file?: File) => {
        if (!file || isPending) return;
        setUploadError(null);
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            setUploadError('Choose a JPG, PNG, or WebP image.');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setUploadError('Choose an image up to 5 MB.');
            return;
        }
        try {
            uploadFile({ prefix: 'sites', site_id, site_code, file });
        } catch {
            setUploadError('Unable to upload image. Please try again.');
        }
    };
    const images = files.filter((file) => file.content_type?.startsWith('image/'));
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const selectedImage = images.find((image) => image.upload_id === selectedId) ?? images[0];
    const [open, setOpen] = useState(false);
    const closeRef = useRef<HTMLButtonElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    useEffect(() => {
        if (!open) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
            triggerRef.current?.focus();
        };
    }, [open]);
    return (
        <div className=''>
            <div ref={triggerRef} role='button' tabIndex={0} aria-label='Open image gallery' onClick={() => setOpen(true)} onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setOpen(true);
                }
            }} className={cn('min-h-0 cursor-pointer', className)}>
                {children}
            </div>
            <AnimatePresence>
                {open && (
                    <motion.div
                        key='gallery-overlay'
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
                        className='fixed inset-0 z-50 flex h-dvh w-dvw items-center justify-center bg-black/80 p-4 backdrop-blur-xl pointer-events-auto sm:p-8'
                    >
                        <motion.div
                            role='dialog'
                            aria-label='Image gallery'
                            className='relative flex h-full max-h-225 w-full max-w-6xl flex-col gap-4 text-white'
                            onClick={(event) => event.stopPropagation()}
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: reduceMotion ? 1 : 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.98 }}
                            transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <header className='flex shrink-0 items-center justify-between gap-4'>
                                <p className='truncate text-sm font-medium'>
                                    {selectedImage?.original_filename || 'Site images'}
                                </p>
                                <button ref={closeRef} type='button' aria-label='Close image gallery' onClick={() => setOpen(false)} className='rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white'>
                                    <X size={20} />
                                </button>
                            </header>
                            <input
                                ref={fileInputRef}
                                type='file'
                                accept='image/jpeg,image/png,image/webp'
                                className='hidden'
                                disabled={isPending}
                                onChange={(event) => {
                                    const file = event.target.files?.[0];
                                    event.target.value = '';
                                    void handleUpload(file);
                                }}
                            />
                            {uploadError && <p role='alert' className='text-sm text-red-300'>{uploadError}</p>}
                            <div className='flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-black/30'>
                                {isLoading ? <p className='text-sm text-white/70' role='status'>Loading images…</p>
                                    : isError ? <p className='text-sm text-white/70' role='alert'>Unable to load images.</p>
                                        : selectedImage ? (
                                            <AnimatePresence mode='wait' initial={false}>
                                                <motion.img
                                                    key={selectedImage.upload_id}
                                                    src={selectedImage.url || selectedImage.thumbnail}
                                                    alt={selectedImage.original_filename}
                                                    initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: reduceMotion ? 0 : 0.15 }}
                                                    className='h-full w-full object-contain'
                                                />
                                            </AnimatePresence>
                                        ) : (
                                            <div className='flex flex-col items-center gap-3 p-6 text-center'>
                                                <ImageUp size={40} className='text-white/50' />
                                                <p className='text-sm text-white/70'>No site images yet.</p>
                                                <button type='button' disabled={isPending} onClick={() => fileInputRef.current?.click()} className='flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-50'>
                                                    {isPending && <Loader2 size={16} className='animate-spin' />}
                                                    {isPending ? 'Uploading...' : 'Upload image'}
                                                </button>
                                                <p className='text-xs text-white/50'>JPG, PNG, or WebP, up to 5 MB</p>
                                            </div>
                                        )}
                            </div>
                            {images.length > 0 && (
                                <div aria-label='Choose an image' className='flex shrink-0 gap-3 overflow-x-auto p-1 pb-2'>
                                    {images.map((image, index) => (
                                        <button
                                            key={image.upload_id}
                                            type='button'
                                            aria-label={`View image ${index + 1}: ${image.original_filename}`}
                                            aria-pressed={selectedImage?.upload_id === image.upload_id}
                                            onClick={() => setSelectedId(image.upload_id)}
                                            className={cn('h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-20 sm:w-28', selectedImage?.upload_id === image.upload_id ? 'ring-white opacity-100' : 'ring-transparent opacity-50 hover:opacity-100')}
                                        >
                                            <img src={image.thumbnail || image.url} alt='' loading='lazy' className='h-full w-full object-cover' />
                                        </button>
                                    ))}
                                    <button
                                        type='button'
                                        disabled={isPending}
                                        onClick={() => fileInputRef.current?.click()}
                                        className='flex h-16 w-24 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-white/40 text-xs transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-50 sm:h-20 sm:w-28'
                                    >
                                        {isPending ? <Loader2 size={20} className='animate-spin' /> : <ImageUp size={20} />}
                                        {isPending ? 'Uploading...' : 'Upload additional'}
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default ImageGallery
