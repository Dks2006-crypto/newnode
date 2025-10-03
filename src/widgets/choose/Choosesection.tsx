export default function Choosesection(){
    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    <div className="md:col-span-4">
                        <h2 className="text-2xl font-medium mb-6">Why\nChoose Us</h2>


                        <div className="flex">
                            <div className="w-1 bg-black mr-4" />
                            <div>
                                <div className="mb-4">
                                    <h3 className="font-semibold">DSLR And Mirrorless</h3>
                                    <p className="text-sm text-gray-600 mt-2">Короткое описание категории, показываемое по умолчанию — как на макете, где первая строка раскрыта.</p>
                                </div>


                                <ul className="space-y-6 text-base text-gray-800">
                                    <li className="flex justify-between items-center">
                                        <span>Drones & Aerial Gear</span>
                                        <span>›</span>
                                    </li>
                                    <li className="flex justify-between items-center">
                                        <span>Lighting Equipment</span>
                                        <span>›</span>
                                    </li>
                                    <li className="flex justify-between items-center">
                                        <span>Learning & Workshop</span>
                                        <span>›</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>


                    <div className="md:col-span-8">
                        <div className="grid grid-cols-3 gap-6 items-start">
                            <div className="col-span-1 space-y-6">
                                <div className="h-32 placeholder rounded-lg-xl"></div>
                                <div className="h-32 placeholder rounded-lg-xl"></div>
                            </div>
                            <div className="col-span-2">
                                <div className="h-72 placeholder rounded-lg-xl"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}