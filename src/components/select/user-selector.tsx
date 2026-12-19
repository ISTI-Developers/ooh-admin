import { useMemo } from 'react';
import { createOptions } from '@/lib/utils';
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from '../ui/combobox';
import { useUsers } from '@/hooks/use-users';
import type { UserPreview } from '@/lib/schema/users.schema';

interface UserSelectorProps {
    defaultValue?: string;
    onChange: (value?: string) => void;
    filter?: (user: UserPreview) => boolean;
}

function UserSelector({ defaultValue, onChange, filter = () => true }: UserSelectorProps) {
    const { data = [], isLoading } = useUsers();

    const options = useMemo(() => {
        const filteredData = data.filter(filter);

        return createOptions(filteredData, (item) => `${item.first_name} ${item.last_name}`, 'account_id')
    }, [data, filter]);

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
            onValueChange={(item) => onChange(item?.value as string)}
            modal={true}
        >
            <ComboboxInput
                className="rounded-lg"
                placeholder={isLoading ? 'Loading users...' : 'Select user'}
                disabled={isLoading}
            />

            <ComboboxContent>
                <ComboboxEmpty>
                    User not found.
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

export default UserSelector;