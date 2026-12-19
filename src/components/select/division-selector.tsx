import { createOptions } from '@/lib/utils';
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '../ui/combobox'
import { useLocations } from '@/hooks/use-locations'

export interface DivisionProps {
    division_id: number,
    division_code: string,
    division_name: string
}
interface DivisionSelectorProps {
    onChange: (value?: number) => void;
}

function DivisionSelector({ onChange }: DivisionSelectorProps) {
    const { data = [] } = useLocations<DivisionProps>();

    const options = createOptions(data, "division_name", "division_id")
    return (
        <Combobox
            items={options}
            autoHighlight
            itemToStringValue={(item: (typeof options)[number]) => item.label}
            onValueChange={(item) => onChange(item?.value ? Number(item.value) : undefined)}
        >
            <ComboboxInput
                className="rounded-lg"
                placeholder="Select division"
            />

            <ComboboxContent>
                <ComboboxEmpty>Division not found.</ComboboxEmpty>

                <ComboboxList>
                    {(item) => (
                        <ComboboxItem
                            key={item.value}
                            value={item}
                        >
                            {item.label}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    );
}

export default DivisionSelector
