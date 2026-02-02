// SocialIcon Component - Responsive
export default function SocialIcon({ href, icon }) {
    return (
        <a
            href={href || "#"}
            className="bg-white p-2 sm:p-3 rounded-lg hover:bg-gray-200 transition-all duration-300 hover:scale-110 transform shadow-md hover:shadow-lg"
        >
            {icon}
        </a>
    );
}
