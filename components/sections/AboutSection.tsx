import { Benefit } from "../../data/types";

interface AboutSectionProps {
    benefits: Benefit[];
}

export default function AboutSection({ benefits }: AboutSectionProps) {
    return (
        <section
            id="about"
            className="py-20 pt-10 lg:pt-16 lg:py-32 flex flex-col gap-16 sm:gap-20 md:gap-24 relative"
        >
            <div className="flex flex-col gap-2 text-center relative before:absolute before:top-0 before:left-0 before:w-2/3 before:h-1.5 before:bg-violet-700 after:absolute after:bottom-0 after:right-0 after:w-2/3 after:h-1.5 after:bg-violet-700 py-4">
                <h6 className="text-large sm:text-xl md:text-2xl">Want to know more?</h6>
                <h3 className="font-semibold text-3xl sm:text-4xl md:text-5xl">
                    A bit <span className="poppins text-violet-400">about</span> me.
                </h3>
            </div>
            <p className="mx-auto poppins font-semibold text-lg sm:text-xl md:text-2xl">
                I am . . .
            </p>
            <div className="flex flex-col gap-20 w-full mx-auto max-w-[800px]">
                {benefits.map((benefit, index) => (
                    <div key={benefit.name} className="flex gap-6 sm:gap-8">
                        <p className="poppins text-4xl sm:text-5xl md:text-6xl text-slate-500 font-semibold">
                            0{index + 1}
                        </p>
                        <div className="flex flex-col gap-6 sm:gap-8">
                            <h3 className="text-2xl sm:text-3xl md:text-5xl">{benefit.name}</h3>
                            <p>{benefit.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <h5 className="text-2xl sm:text-3xl font-semibold text-center poppins">
                The <span className="text-violet-400">Complete</span> Package
            </h5>
            <div className="flex flex-col overflow-x-scroll gap-10 max-w-[800px] mx-auto w-full">
                <table className="bg-white text-slate-700 rounded text-center">
                    <thead className="border-b border-solid border-slate-200">
                        <tr>
                            <th />
                            <th className="whitespace-nowrap p-2 px-4">Candidate #1</th>
                            <th className="whitespace-nowrap p-2 px-4">Candidate #2</th>
                            <th className="whitespace-nowrap p-2 px-4">Candidate #3</th>
                            <th className="bg-violet-700 text-white whitespace-nowrap p-4 px-8">Me</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-solid border-slate-200">
                            <td className="border-r border-solid border-white pl-4 pr-8 py-4 font-semibold text-sm">Dedication</td>
                            <td><i className="fa-solid fa-xmark text-slate-500" /></td>
                            <td><i className="fa-solid fa-check text-slate-500" /></td>
                            <td><i className="fa-solid fa-xmark text-slate-500" /></td>
                            <td><i className="fa-solid fa-check text-green-500" /></td>
                        </tr>
                        <tr className="border-b border-solid border-slate-200">
                            <td className="border-r border-solid border-white pl-4 pr-8 py-4 font-semibold text-sm">Critical Thought</td>
                            <td><i className="fa-solid fa-xmark text-slate-500" /></td>
                            <td><i className="fa-solid fa-check text-slate-500" /></td>
                            <td><i className="fa-solid fa-check text-slate-500" /></td>
                            <td><i className="fa-solid fa-check text-green-500" /></td>
                        </tr>
                        <tr>
                            <td className="border-r border-solid border-white pl-4 pr-8 py-4 font-semibold text-sm">Interpersonal Skills</td>
                            <td><i className="fa-solid fa-check text-slate-500" /></td>
                            <td><i className="fa-solid fa-check text-slate-500" /></td>
                            <td><i className="fa-solid fa-xmark text-slate-500" /></td>
                            <td><i className="fa-solid fa-check text-green-500" /></td>
                        </tr>
                        <tr className="border-t border-solid border-slate-200">
                            <td className="border-r border-solid border-white pl-4 pr-8 py-4 font-semibold text-sm">Progamming Ability</td>
                            <td><i className="fa-solid fa-check text-slate-500" /></td>
                            <td><i className="fa-solid fa-xmark text-slate-500" /></td>
                            <td><i className="fa-solid fa-check text-slate-500" /></td>
                            <td><i className="fa-solid fa-check text-green-500" /></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="mx-auto -mt-12 italic sm:hidden opacity-50">
                <p>Scroll to see more &rarr;</p>
            </div>
            <p className="mx-auto">So why not invest?</p>
        </section>
    );
}
