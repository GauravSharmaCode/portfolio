export default function Footer() {
    return (
        <footer
            id="contact"
            className="py-20 sm:py-32 bg-black border-t border-solid border-violet-950 flex flex-col gap-4 sm:gap-8 justify-center items-center"
        >
            <p className="px-4 py-2 bg-white text-slate-950 font-medium">
                Connect with me &darr;
            </p>
            <div className="flex flex-col gap-4 items-center justify-center">
                <p>
                    <b className="pr-2">Email</b>
                    <a href="mailto:shrma.gurv@gmail.com" target="_blank" rel="noopener noreferrer">
                        shrma.gurv@gmail.com
                    </a>
                </p>
                <p>
                    <b className="pr-2">GitHub</b>
                    <a
                        href="https://github.com/GauravSharmaCode"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-violet-400"
                    >
                        GauravSharmaCode
                        <sup>
                            <span className="text-xs scale-75 pl-0.5">
                                <i className="fa-solid fa-arrow-up-right-from-square text-xs scale-[75%]" />
                            </span>
                        </sup>
                    </a>
                </p>
                <p>
                    <b className="pr-2">LinkedIn</b>
                    <a
                        href="https://www.linkedin.com/in/gauravsharmacode/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-violet-400"
                    >
                        gaurav_sharma-code
                        <sup>
                            <span className="text-xs scale-75 pl-0.5">
                                <i className="fa-solid fa-arrow-up-right-from-square text-xs scale-[75%]" />
                            </span>
                        </sup>
                    </a>
                </p>
            </div>
        </footer>
    );
}
