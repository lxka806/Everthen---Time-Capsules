
import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import {
    ArrowLeft,
    Image as ImageIcon,
    Video,
    Calendar,
    UploadCloud,
    X,
    FileVideo,
    CheckCircle2
} from "lucide-react"
import API from "../services/api"

function localDateTimeMinimum() {
    const date = new Date()
    date.setMinutes(date.getMinutes() + 1)
    date.setSeconds(0, 0)

    const timezoneOffset = date.getTimezoneOffset() * 60000

    return new Date(date.getTime() - timezoneOffset)
        .toISOString()
        .slice(0, 16)
}

const fieldBase =
    "w-full rounded-xl border border-hair bg-ink-soft px-4 py-3 text-[15px] text-cream placeholder:text-cream-muted outline-none transition-colors focus:border-gold/50 focus:bg-ink-card"

const labelBase =
    "block text-[11px] font-medium uppercase tracking-label text-cream-muted"

const MAX_PHOTO_SIZE = 10 * 1024 * 1024
const MAX_VIDEO_SIZE = 100 * 1024 * 1024
const MAX_PHOTOS = 12
const MAX_VIDEOS = 8

const PHOTO_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp"
]

const VIDEO_TYPES = [
    "video/mp4",
    "video/webm"
]

function CreateCapsule() {
    const navigate = useNavigate()

    const [title, setTitle] = useState("")
    const [message, setMessage] = useState("")
    const [openTime, setOpenTime] = useState("")

    const [photos, setPhotos] = useState([])
    const [videos, setVideos] = useState([])
    const previewUrls = useRef(new Set())

    const [error, setError] = useState("")
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        const urls = previewUrls.current
        return () => {
            urls.forEach(url => URL.revokeObjectURL(url))
            urls.clear()
        }
    }, [])

    // Validate and add photos
    function handlePhotos(files) {
        const selectedFiles = Array.from(files)

        const validFiles = []
        const errors = []

        selectedFiles.forEach(file => {
            if (photos.length + validFiles.length >= MAX_PHOTOS) {
                errors.push(`You can add up to ${MAX_PHOTOS} photos`)
                return
            }

            if (!PHOTO_TYPES.includes(file.type)) {
                errors.push(`${file.name}: Unsupported image format`)
                return
            }

            if (file.size > MAX_PHOTO_SIZE) {
                errors.push(`${file.name}: Image exceeds 10MB`)
                return
            }

            validFiles.push(file)
        })

        const photosWithPreviews = validFiles.map(file => {
            const previewUrl = URL.createObjectURL(file)
            previewUrls.current.add(previewUrl)
            return { file, previewUrl }
        })

        setPhotos(prev => [...prev, ...photosWithPreviews])

        setError(errors.join(". "))
    }

    // Validate and add videos
    function handleVideos(files) {
        const selectedFiles = Array.from(files)

        const validFiles = []
        const errors = []

        selectedFiles.forEach(file => {
            if (videos.length + validFiles.length >= MAX_VIDEOS) {
                errors.push(`You can add up to ${MAX_VIDEOS} videos`)
                return
            }

            if (!VIDEO_TYPES.includes(file.type)) {
                errors.push(`${file.name}: Unsupported video format`)
                return
            }

            if (file.size > MAX_VIDEO_SIZE) {
                errors.push(`${file.name}: Video exceeds 100MB`)
                return
            }

            validFiles.push(file)
        })

        setVideos(prev => [...prev, ...validFiles])

        setError(errors.join(". "))
    }

    // Remove photo
    function removePhoto(index) {
        const photo = photos[index]
        if (photo) {
            URL.revokeObjectURL(photo.previewUrl)
            previewUrls.current.delete(photo.previewUrl)
        }
        setPhotos(prev => prev.filter((_, i) => i !== index))
    }

    // Remove video
    function removeVideo(index) {
        setVideos(prev => prev.filter((_, i) => i !== index))
    }

    // Submit capsule
    async function handleSubmit(event) {
        event.preventDefault()

        setError("")

        if (!openTime || new Date(openTime) <= new Date()) {
            setError("Please choose a valid future opening date.")
            return
        }

        setSubmitting(true)

        try {
            const formData = new FormData()

            formData.append("title", title.trim())
            formData.append("message", message.trim())
            formData.append(
                "openTime",
                new Date(openTime).toISOString()
            )

            photos.forEach(photo => {
                formData.append("photos", photo.file)
            })

            videos.forEach(video => {
                formData.append("videos", video)
            })

            await API.post("/messages", formData)

            navigate("/dashboard", { replace: true })

        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                requestError.message ||
                "Could not create your capsule."
            )
        } finally {
            setSubmitting(false)
        }
    }

    const wordCount = message.trim()
        ? message.trim().split(/\s+/).length
        : 0

    return (
        <main className="min-h-screen bg-ink text-cream">

            <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">

                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-label text-cream-muted transition-colors hover:text-cream-soft"
                >
                    <ArrowLeft size={14} aria-hidden />
                    Back to dashboard
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1]
                    }}
                    className="mt-8"
                >
                    <p className="text-[11px] font-medium uppercase tracking-label text-gold">
                        Make a memory
                    </p>

                    <h1 className="mt-4 font-serif text-4xl leading-[1.05] text-cream sm:text-5xl">
                        Preserve a moment in time.
                    </h1>

                    <p className="mt-4 max-w-lg text-[14px] leading-7 text-cream-soft">
                        Your message stays sealed until the date you choose.
                    </p>
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.7,
                        delay: 0.1,
                        ease: [0.22, 1, 0.36, 1]
                    }}
                    onSubmit={handleSubmit}
                    className="mt-10 space-y-8"
                >

                    {/* LETTER SURFACE */}

                    <div className="relative overflow-hidden rounded-3xl border border-hair">

                        <div
                            aria-hidden
                            className="absolute inset-0"
                            style={{
                                background: "linear-gradient(180deg, #221d16 0%, #1c1813 100%)"
                            }}
                        />

                        <div
                            aria-hidden
                            className="pointer-events-none absolute inset-0 opacity-[0.06]"
                            style={{
                                backgroundImage: "radial-gradient(rgba(237,229,215,0.6) 1px, transparent 1px)",
                                backgroundSize: "18px 18px"
                            }}
                        />

                        <div className="relative px-6 py-8 sm:px-10 sm:py-10">

                            <label className="block">

                                <span className={labelBase}>
                                    Capsule title
                                </span>

                                <input
                                    className="mt-3 w-full border-0 border-b border-hair bg-transparent px-0 py-3 font-serif text-2xl text-cream placeholder:font-serif placeholder:text-cream-muted/60 outline-none transition-colors focus:border-gold/50 sm:text-3xl"
                                    maxLength={120}
                                    onChange={event => setTitle(event.target.value)}
                                    placeholder="A name for this moment…"
                                    required
                                    value={title}
                                />

                            </label>

                            <label className="mt-8 block">

                                <span className={labelBase}>
                                    Your message
                                </span>

                                <textarea
                                    className="mt-3 min-h-56 w-full resize-y border-0 bg-transparent px-0 py-3 font-serif text-xl leading-[1.75] text-cream placeholder:text-cream-muted/60 outline-none sm:text-2xl sm:leading-[1.7]"
                                    onChange={event => setMessage(event.target.value)}
                                    placeholder="Dear future me…"
                                    required
                                    value={message}
                                />

                            </label>

                            <div className="mt-4 flex items-center justify-between border-t border-hair pt-4 text-[11px] text-cream-muted">

                                <span>
                                    {wordCount} {wordCount === 1 ? "word" : "words"}
                                </span>

                                <span>
                                    {message.length} characters
                                </span>

                            </div>

                        </div>
                    </div>

                    {/* OPENING DATE */}

                    <div className="rounded-2xl border border-hair bg-ink-card p-6">

                        <label className="block">

                            <span className={`${labelBase} flex items-center gap-2`}>
                                <Calendar size={12} className="text-gold/70" aria-hidden />
                                Open date and time
                            </span>

                            <input
                                className={`${fieldBase} mt-3 [color-scheme:dark]`}
                                min={localDateTimeMinimum()}
                                onChange={event => setOpenTime(event.target.value)}
                                required
                                type="datetime-local"
                                value={openTime}
                            />

                        </label>

                        <p className="mt-3 text-[12px] leading-6 text-cream-muted">
                            Choose the moment this capsule becomes available.
                            Until then, it stays sealed.
                        </p>

                    </div>

                    {/* PHOTO UPLOAD */}

                    <div className="rounded-2xl border border-hair bg-ink-card p-6">

                        <div className="mb-5 flex items-center gap-2">

                            <ImageIcon size={15} className="text-gold" />

                            <h3 className={labelBase}>
                                Your photographs
                            </h3>

                            <span className="ml-1 text-[10px] normal-case tracking-normal text-cream-muted">
                                (optional)
                            </span>

                        </div>

                        <label
                            onDragOver={event => event.preventDefault()}
                            onDrop={event => {
                                event.preventDefault()
                                handlePhotos(event.dataTransfer.files)
                            }}
                            className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gold/30 bg-ink-soft p-8 transition hover:border-gold/70 hover:bg-gold/5"
                        >

                            <div className="rounded-full bg-gold/10 p-4">
                                <UploadCloud size={27} className="text-gold" />
                            </div>

                            <div className="text-center">

                                <p className="text-sm text-cream">
                                    Click to upload or drag photos here
                                </p>

                                <p className="mt-2 text-xs text-cream-muted">
                                    PNG, JPG, JPEG, WEBP
                                </p>

                                <p className="mt-1 text-xs text-cream-muted">
                                    Maximum 10MB per image
                                </p>

                            </div>

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                className="hidden"
                                onChange={event => {
                                    handlePhotos(event.target.files)
                                    event.target.value = ""
                                }}
                            />

                        </label>

                        {photos.length > 0 && (

                            <div className="mt-6">

                                <div className="mb-3 flex items-center justify-between">

                                    <p className="text-[11px] uppercase tracking-label text-cream-muted">
                                        Selected photographs
                                    </p>

                                    <span className="text-xs text-gold">
                                        {photos.length} selected
                                    </span>

                                </div>

                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                                    {photos.map((preview, index) => (

                                        <div
                                            key={`${preview.file.name}-${index}`}
                                            className="group relative aspect-square overflow-hidden rounded-xl border border-hair"
                                        >

                                            <img
                                                src={preview.previewUrl}
                                                alt={preview.file.name}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />

                                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">

                                                <p className="truncate text-xs text-white">
                                                    {preview.file.name}
                                                </p>

                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => removePhoto(index)}
                                                aria-label={`Remove ${preview.file.name}`}
                                                className="absolute right-2 top-2 rounded-full bg-black/80 p-2 text-white transition hover:bg-red-600"
                                            >
                                                <X size={14} />
                                            </button>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        )}

                    </div>

                    {/* VIDEO UPLOAD */}

                    <div className="rounded-2xl border border-hair bg-ink-card p-6">

                        <div className="mb-5 flex items-center gap-2">

                            <Video size={15} className="text-gold" />

                            <h3 className={labelBase}>
                                Your videos
                            </h3>

                            <span className="ml-1 text-[10px] normal-case tracking-normal text-cream-muted">
                                (optional)
                            </span>

                        </div>

                        <label
                            onDragOver={event => event.preventDefault()}
                            onDrop={event => {
                                event.preventDefault()
                                handleVideos(event.dataTransfer.files)
                            }}
                            className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gold/30 bg-ink-soft p-8 transition hover:border-gold/70 hover:bg-gold/5"
                        >

                            <div className="rounded-full bg-gold/10 p-4">
                                <UploadCloud size={27} className="text-gold" />
                            </div>

                            <div className="text-center">

                                <p className="text-sm text-cream">
                                    Click to upload or drag videos here
                                </p>

                                <p className="mt-2 text-xs text-cream-muted">
                                    MP4, WEBM
                                </p>

                                <p className="mt-1 text-xs text-cream-muted">
                                    Maximum 100MB per video
                                </p>

                            </div>

                            <input
                                type="file"
                                accept="video/mp4,video/webm"
                                multiple
                                className="hidden"
                                onChange={event => {
                                    handleVideos(event.target.files)
                                    event.target.value = ""
                                }}
                            />

                        </label>

                        {videos.length > 0 && (

                            <div className="mt-6 space-y-3">

                                <div className="mb-3 flex items-center justify-between">

                                    <p className="text-[11px] uppercase tracking-label text-cream-muted">
                                        Selected videos
                                    </p>

                                    <span className="text-xs text-gold">
                                        {videos.length} selected
                                    </span>

                                </div>

                                {videos.map((video, index) => (

                                    <div
                                        key={`${video.name}-${index}`}
                                        className="flex items-center justify-between gap-3 rounded-xl border border-hair bg-ink-soft p-3"
                                    >

                                        <div className="flex min-w-0 items-center gap-3">

                                            <div className="rounded-lg bg-gold/10 p-2">
                                                <FileVideo size={19} className="text-gold" />
                                            </div>

                                            <div className="min-w-0">

                                                <p className="truncate text-sm text-cream">
                                                    {video.name}
                                                </p>

                                                <p className="mt-1 text-xs text-cream-muted">
                                                    {(video.size / (1024 * 1024)).toFixed(2)} MB
                                                </p>

                                            </div>

                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeVideo(index)}
                                            aria-label={`Remove ${video.name}`}
                                            className="shrink-0 rounded-full p-2 text-cream-muted transition hover:bg-red-500/10 hover:text-red-400"
                                        >
                                            <X size={17} />
                                        </button>

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                    {/* ERROR MESSAGE */}

                    {error && (

                        <div
                            className="rounded-2xl border border-warning/40 bg-warning/10 p-5 text-sm"
                            role="alert"
                        >

                            <p className="font-medium text-warning">
                                Could not seal this capsule
                            </p>

                            <p className="mt-1 text-cream-soft">
                                {error}
                            </p>

                        </div>

                    )}

                    {/* SELECTED FILE SUMMARY */}

                    {(photos.length > 0 || videos.length > 0) && (

                        <div className="flex items-center gap-3 rounded-xl border border-gold/20 bg-gold/5 p-4">

                            <CheckCircle2 size={18} className="shrink-0 text-gold" />

                            <p className="text-xs text-cream-soft">
                                {photos.length} photos and {videos.length} videos
                                ready to be added to your capsule.
                            </p>

                        </div>

                    )}

                    {/* SUBMIT */}

                    <div className="flex items-center justify-between gap-4 border-t border-hair pt-6">

                        <Link
                            to="/dashboard"
                            className="text-[11px] font-medium uppercase tracking-label text-cream-muted transition-colors hover:text-cream-soft"
                        >
                            Cancel
                        </Link>

                        <button
                            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
                            disabled={submitting}
                            type="submit"
                        >
                            {submitting
                                ? "Uploading your memories..."
                                : "Seal Capsule"}
                        </button>

                    </div>

                </motion.form>

            </div>

        </main>
    )
}

export default CreateCapsule
