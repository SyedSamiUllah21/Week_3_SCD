// SectionHeader Component - Responsive
export default function SectionHeader({ title, subtitle }) {
    return (
        <div className="mb-6 md:mb-8 lg:mb-12">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif mb-2 md:mb-4">{title}</h3>
            {subtitle && (
                <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-full md:max-w-4xl lg:max-w-5xl leading-relaxed">
                    {subtitle}
                </p>
            )}
        </div>
    );
}
