interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
    label?: string;
    isTextArea?: boolean;
}

export const Input = ({ label, isTextArea, className, ...props }: InputProps) => {
    const baseStyles = "w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all text-slate-800 placeholder:text-slate-400";

    return (
        <div className="flex flex-col gap-2 w-full">
            {label && <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">{label}</label>}

            {isTextArea ? (
                <textarea
                    className={`${baseStyles} min-h-[120px] resize-none ${className}`}
                    {...(props as any)}
                />
            ) : (
                <input
                    className={`${baseStyles} ${className}`}
                    {...props}
                />
            )}
        </div>
    );
};