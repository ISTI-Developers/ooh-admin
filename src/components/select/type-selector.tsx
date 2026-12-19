import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '../ui/combobox'
import { useTypes } from '@/hooks/use-misc';
import { capitalize, createOptions } from '@/lib/utils';

interface TypeSelectorProps {
    onChange: (value: number | null) => void;
}

function TypeSelector({ onChange }: TypeSelectorProps) {
    const { data = [] } = useTypes();

    const options = createOptions(data, "name", "type_id")
    return (
        <Combobox
            items={options}
            autoHighlight
            itemToStringValue={(item: (typeof options)[number]) => capitalize(item.label)}
            onValueChange={(item) => onChange(item?.value ? Number(item.value) : null)}
        >
            <ComboboxInput
                className="rounded-lg"
                placeholder="Select type"
            />

            <ComboboxContent>
                <ComboboxEmpty>Type not found.</ComboboxEmpty>

                <ComboboxList>
                    {(item) => (
                        <ComboboxItem
                            className="capitalize"
                            key={item.value}
                            value={item}
                        >
                            {capitalize(item.label)}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    );
}

export default TypeSelector