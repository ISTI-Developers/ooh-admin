import { useMemo } from 'react';
import { useCompanies } from '@/hooks/use-companies';
import { createOptions } from '@/lib/utils';
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from '../ui/combobox';

interface CompanySelectorProps {
    defaultValue?: string;
    onChange: (value?: string) => void;
}

function CompanySelector({ defaultValue, onChange }: CompanySelectorProps) {
    const { data = [], isLoading } = useCompanies();

    const options = useMemo(
        () => createOptions(data, 'name', 'company_id'),
        [data]
    );

    const selectedOption = useMemo(
        () => options.find(option => option.value === defaultValue),
        [options, defaultValue]
    );

    return (
        <Combobox
            items={options}
            defaultValue={selectedOption}
            autoHighlight
            itemToStringValue={(item) => item.label}
            onValueChange={(item) => onChange(item?.value)}
            modal={true}
        >
            <ComboboxInput
                className="rounded-lg"
                placeholder={isLoading ? 'Loading companies...' : 'Select company'}
                disabled={isLoading}
            />

            <ComboboxContent>
                <ComboboxEmpty>
                    Company not found.
                </ComboboxEmpty>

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

export default CompanySelector;