import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const BonusDrop = () => {
    return <section className="border border-[rgb(var(--lb-blue-300))] rounded">
        <form>
            <div className="p-4 border-b border-[rgb(var(--lb-blue-300))]">
                <div className="mb-2">
                    <div className="text-white text-[14px] font-bold">Redeem Bonus Drop</div>
                    <div className="text-[rgb(var(--lb-blue-250))] text-[14px] mb-2 border-b border-[rgb(var(--lb-blue-300))] pb-3">Find bonus drop codes on our social media's such as Twitter & Telegram
                    </div>
                    <div className="text-white text-[14px] font-bold">Code <span className="text-red-500">*</span></div>
                    <Input className="border border-[rgb(var(--lb-blue-200))] w-[55%]" name="code" />
                </div>

            </div>
            <div className="mt-0 p-4 flex justify-end">
                <Button className="bg-green-500 py-2  text-white rounded hover:bg-green-600">Submit</Button>
            </div>

        </form>
    </section>;
};
export default BonusDrop;