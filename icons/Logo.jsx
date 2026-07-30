export default function LogoIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 20 60 20" width="40" height="40">
            <defs>
                <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
            </defs>
            <rect x="8" y="8" width="48" height="48" rx="14" fill="url(#g)" />
            <path d="M32 18
           L36 28
           L46 32
           L36 36
           L32 46
           L28 36
           L18 32
           L28 28Z"
                fill="white" />
        </svg>
    )
}