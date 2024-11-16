import { AvatarFallback, AvatarImage, Avatar as AvatarIcon } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

const Avatar = () => {
    return <section className="border border-[rgb(var(--lb-blue-300))] rounded">
        <form>
            <div className="p-4 border-b border-[rgb(var(--lb-blue-300))] flex justify-center">
                <div className="text-center">
                    <div className="flex justify-center mb-2">
                        <AvatarIcon className="h-16 w-16">
                            <AvatarImage src="https://github.com/shadcn.png" alt="avatar" />
                            <AvatarFallback>CN</AvatarFallback>
                        </AvatarIcon>
                    </div>

                    <div className="text-[rgb(var(--lb-blue-250))] text-[13px] mb-2">* JPG or PNG</div>
                    <div className="text-[rgb(var(--lb-blue-250))] text-[13px] mb-2">* Max File Size 2MB</div>
                </div>
            </div>
            <div className="mt-0 p-4 flex justify-end">
                <Button className="bg-green-500 py-2  text-white rounded hover:bg-green-600">Update</Button>
            </div>

        </form>
    </section>;
};
export default Avatar;