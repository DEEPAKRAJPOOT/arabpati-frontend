import { Button } from '@/components/ui/button';

const ResponsibleGambling = () => {
    return <section className="border border-[rgb(var(--lb-blue-300))] rounded">
        <div className="p-4 border-b border-[rgb(var(--lb-blue-300))]">
            <div className="mb-2">
                <div className="text-white text-[14px] font-bold">Self Exclusion</div>
                <div className="text-[rgb(var(--lb-blue-250))] text-[13px] mb-2">Need a break from Luckybird.io? To start the automated self exclusion process, please click the button below to receive confirmation instructions via email.</div>
            </div>
        </div>
        <div className="mt-0 p-4 flex justify-between">
            <div className="text-[rgb(var(--lb-blue-250))] text-[13px] mb-2">
                Learn more about
                <span className="text-white text-[14px] font-bold cursor-pointer"> Self Exclusion</span>
            </div>
            <Button className="bg-gray-500 py-2 text-white rounded hover:bg-gray-600 mr-2">Request Self Exclusion</Button>
        </div>
    </section>;
};
export default ResponsibleGambling;