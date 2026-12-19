import Alert from '@/components/dialog/alert';
import UserSelector from '@/components/select/user-selector';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { usePermission } from '@/hooks/use-roles';
import { useCompanyMembers, useUpdateUser } from '@/hooks/use-users';
import type { DataTableFeatures } from '@/lib/features'
import type { Company } from '@/lib/schema/company.schema'
import type { CellContext } from '@tanstack/react-table';
import { ArrowUpRightIcon, CircleMinusIcon, UserPlusIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

function MembersCell({ row }: CellContext<DataTableFeatures, Company>) {
    const [searchParams, setSearchParams] = useSearchParams();
    const { access, isLoading } = usePermission(['add.member', 'edit.members'] as const)
    const { mutate: updateMember } = useUpdateUser()
    const company_name = row.original.name;
    const company_id = row.original.company_id;
    const [open, setOpen] = useState(searchParams.get("c") === company_id || false)
    const [selectedUserId, setSelectedUserId] = useState<string | undefined>()
    const { data: members = [] } = useCompanyMembers(company_id);

    const handleUpdateMember = (account_id: string, toThisCompany: boolean = false) => {
        updateMember({
            account_id,
            data: {
                company_id: toThisCompany ? company_id : null,
            },
            table: "user_information"
        },)
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setOpen(searchParams.get("c") === company_id);
    }, [searchParams, company_id]);

    return (
        <Sheet
            open={open}
            modal={false}
            onOpenChange={(value) => {
                setOpen(value);

                setSearchParams(prev => {
                    const params = new URLSearchParams(prev);

                    if (!value) {
                        params.delete("c");
                    } else {
                        params.set("c", company_id);
                    }

                    return params;
                });
            }}
        >
            <SheetTrigger className='underline flex items-center gap-1'>
                {members.length ? `${members.length} members` : "No Members Yet"}
                <ArrowUpRightIcon size={12} className='mt-0.5' />
            </SheetTrigger>
            {open &&
                <div className="fixed bg-black/10 backdrop-blur w-full h-full top-0 left-0 z-30 pointer-events-auto transition-all" onClick={() => {
                    setOpen(false);
                    setSearchParams(prev => {
                        const params = new URLSearchParams(prev);
                        params.delete("c")
                        return params;
                    });
                }} />
            }
            <SheetContent>
                <SheetHeader className='pb-4'>
                    <SheetTitle>{company_name}</SheetTitle>
                    <SheetDescription>Manage members within this company.</SheetDescription>
                </SheetHeader>
                <main className='flex flex-col gap-4 px-3'>
                    {isLoading ? <Skeleton className="w-full h-20" /> : access["add.member"] &&
                        <section className='rounded-3xl border p-3'>
                            <div className='mb-3 flex items-center gap-2 font-medium'>
                                <UserPlusIcon size={16} />
                                Add a member
                            </div>
                            <UserSelector onChange={(user) => setSelectedUserId(user)} filter={(user) => !user.company_id} />
                            <Button type='button' className='mt-3 w-full' disabled={!selectedUserId} onClick={() => handleUpdateMember(selectedUserId!, true)}>
                                Add Member
                            </Button>
                        </section>}
                    {members.map(member => {
                        return <div key={member.account_id} className='group flex items-center gap-2 p-2 rounded-full transition-all hover:bg-muted'>
                            <Link to={`/users?u=${member.account_id}`} className='flex items-center gap-2 underline decoration-transparent hover:decoration-primary'>
                                <Avatar className='size-10'>
                                    <AvatarFallback>{`${member.first_name.charAt(0)}${member.last_name.charAt(0)}`}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className='capitalize font-semibold truncate'>{`${member.first_name} ${member.last_name}`}</p>
                                    <p className='text-xs text-muted-foreground'>{member.email_address}</p>
                                </div>
                            </Link>
                            <Alert title='Remove User' description={`Are you sure you want to remove ${member.first_name} from this company?`} action={{
                                label: "Remove",
                                variant: "destructive",
                                onClick: () => handleUpdateMember(member.account_id)
                            }} asChild>
                                {access['edit.members'] &&
                                    <Button className='ml-auto' size="icon" variant="destructive">
                                        <CircleMinusIcon />
                                    </Button>
                                }
                            </Alert>
                        </div>
                    })}
                </main>
            </SheetContent>
        </Sheet >
    )
}

export default MembersCell
