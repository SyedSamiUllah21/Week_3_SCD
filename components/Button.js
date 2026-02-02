// Button Component - Responsive
export default function Button({ children, variant = "primary", onClick, href }) {
    const baseStyles = "px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 rounded-lg shadow-lg text-xs sm:text-sm font-medium transition-all duration-300 hover:scale-105 transform";

    const variants = {
        primary: "bg-blue-600 hover:bg-blue-700 text-white",
        secondary: "bg-white hover:bg-gray-200 text-black",
        outline: "bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
    };

    const className = `${baseStyles} ${variants[variant] || variants.primary}`;

    if (href) {
        return (
            <a href={href} className={className}>
                {children}
            </a>
        );
    }

    return (
        <button onClick={onClick} className={className}>
            {children}
        </button>
    );
}
