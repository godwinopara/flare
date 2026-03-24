import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

export default function FlareTokenDropdown() {
    const [selected, setSelected] = useState("flare");
    return (
        <Select value={selected} onValueChange={(value) => setSelected(value)}>
            <SelectTrigger className="min-w-[220px] py-6 rounded-[31.008px]">
                <SelectValue className="border-black" />
            </SelectTrigger>
            <SelectContent className="p-1 grid gap-y-5">
                <SelectItem value="flare" className="hover:rounded-[20px] py-2.5 pr-4 pl-1.5">
                    <span className="flex items-center gap-x-3 w-[150px] border-black">
                        <img alt="flare icon" src="/images/flare-red.svg" className="w-11 h-11" />
                        <span className="text-black font-medium block text-xl">Flare</span>
                    </span>
                </SelectItem>
                <SelectItem value="sgb" className="hover:rounded-[20px] py-2.5 pr-4 pl-1.5">
                    <span className="flex items-center gap-x-3 w-[150px] border-black">
                        <img alt="flare icon" src="/images/sgb.svg" className="w-11 h-11" />
                        <span className="text-black font-medium block text-xl">Songbird</span>
                    </span>
                </SelectItem>
            </SelectContent>
        </Select>
    );
}
