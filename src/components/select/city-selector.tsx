import { createOptions } from '@/lib/utils';
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '../ui/combobox'
import { useLocations } from '@/hooks/use-locations'

export interface CityProps {
    city_id: number,
    city_code: string,
    city_name: string
}
interface CitySelectorProps {
    division_id?: number | null;
    onChange: (value: number | null) => void;
}

function CitySelector({ division_id, onChange }: CitySelectorProps) {
    const { data = [] } = useLocations<CityProps>(division_id!);

    const options = createOptions(data, "city_name", "city_id");

    return (
        <Combobox
            key={division_id}
            disabled={!division_id}
            items={options}
            autoHighlight
            itemToStringValue={(item: (typeof options)[number]) => item.label}
            onValueChange={(item) => onChange(item?.value ? Number(item.value) : null)}
        >
            <ComboboxInput
                className="rounded-lg"
                placeholder="Select city"
            />

            <ComboboxContent>
                <ComboboxEmpty>city not found.</ComboboxEmpty>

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

export default CitySelector