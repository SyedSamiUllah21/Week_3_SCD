// ServiceCard Component - Responsive
export default function ServiceCard({ icon, title, description, sub_Title }) {
    return (
        <div className="bg-white text-black rounded-lg p-4 sm:p-6 md:p-8 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-shadow duration-300 hover:scale-105 transform transition-transform">
            <div className="mb-3 md:mb-4 text-black text-2xl sm:text-3xl">
                {icon}
            </div>
            <h4 className="font-bold text-base sm:text-lg mb-2 md:mb-4">{title}</h4>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4 md:mb-6">
                {description}
            </p>
            <span className="text-xs sm:text-sm font-semibold cursor-pointer hover:underline text-blue-600">
                {sub_Title}
            </span>
        </div>
    );
}
