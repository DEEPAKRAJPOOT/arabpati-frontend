import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

function CustomSelect({ options = [], selectedValue, onValueChange, placeholder = 'Select a value', className }) {
    return (
        <Select value={selectedValue} onValueChange={onValueChange} >
            <SelectTrigger className={`w-[180px] bg-[rgb(var(--lb-blue-900))] text-white border-[rgb(var(--lb-blue-900))] ${className}`}>
                <SelectValue placeholder={placeholder} className="text-white" />
            </SelectTrigger>
            <SelectContent className="bg-[rgb(var(--lb-blue-900))] border-[rgb(var(--lb-blue-900))]">
                <SelectGroup>
                    {/* If you want the label in white, uncomment this */}
                    {/* <SelectLabel className="text-white">{label}</SelectLabel> */}
                    {options.map((option) => (
                        <SelectItem key={option.value} value={option.value} className="text-white bg-[rgb(var(--lb-blue-900))] hover:bg-[rgb(var(--lb-blue-600))]">
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}

export default CustomSelect;
