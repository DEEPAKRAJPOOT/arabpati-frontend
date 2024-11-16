import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';


const Verify = () => {
    return <section>
        <div className="text-white text-[14px] font-bold">Your account status: <span className="text-red-500 text-[14px] font-bold">Not Verified</span></div>
        <Accordion type="single" collapsible className="w-full">
            <AccordionItem
                value="item-1"
                className="bg-[rgb(var(--lb-blue-600))] hover:bg-[rgb(var(--lb-blue-600))] rounded border-none mb-4 mt-4 p-1"
            >
                <AccordionTrigger className="hover:bg-[rgb(var(--lb-blue-600))]">
                    <div className="text-white text-[13px] font-bold">
                        Basic Information: <span className="text-red-500 text-[14px] font-bold">(Not Verified)</span></div>
                </AccordionTrigger>
                <AccordionContent className="border-t border-[rgb(var(--lb-blue-300))]">
                    Yes. It adheres to the WAI-ARIA design pattern.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem
                value="item-2"
                className="bg-[rgb(var(--lb-blue-600))] rounded border-none mb-4 mt-4 p-1"
            >
                <AccordionTrigger className="hover:bg-[rgb(var(--lb-blue-600))]">
                    <div className="text-white text-[13px] font-bold">Name Verification: <span className="text-red-500 text-[14px] font-bold">(Not Verified)</span></div>
                </AccordionTrigger>
                <AccordionContent className="border-t border-[rgb(var(--lb-blue-300))]">
                    Yes. It comes with default styles that matches the other
                    components&apos; aesthetic.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    </section>;
};
export default Verify;