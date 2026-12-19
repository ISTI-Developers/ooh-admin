import { CheckIcon, PencilIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useUpdateRoleDetails } from "@/hooks/use-roles";
import type { Role } from "@/lib/types/roles";

function EditRoleDetails({ role_id, name, description }: Role) {
  const { mutate: updateRoleDetails } = useUpdateRoleDetails();
  const [editing, setEditing] = useState(false);
  const [details, setDetails] = useState({
    name: "",
    description: ""
  });
  const handleSubmit = () => {
    updateRoleDetails({
      role_id,
      ...details
    }, {
      onSuccess: () => {
        setEditing(false);
        setDetails({
          name: "",
          description: ""
        })
      }
    })
  }
  return (
    <div className="space-y-2">
      {editing ?
        <div className="flex items-start gap-2">
          <div className="flex flex-col gap-2">
            <Input
              autoFocus
              value={details.name}
              className="w-fit"
              onChange={(e) => setDetails((prev) => {
                return { ...prev, name: e.target.value }
              })}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
                if (e.key === "Escape") setEditing(false);
              }}
            />
            <Textarea className="min-w-sm" value={details.description} onChange={(e) => setDetails((prev) => {
              return { ...prev, description: e.target.value }
            })}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
                if (e.key === "Escape") setEditing(false);
              }} />
          </div>
          <Button size="icon" onClick={handleSubmit}>
            <CheckIcon />
          </Button>
          <Button
            size="icon"
            variant="outline"
            onClick={() => setEditing(false)}
          >
            <XIcon />
          </Button>
        </div>
        :
        <button
          type="button"
          className="flex items-start gap-2 text-left"
          onClick={() => {
            setDetails({ name, description })
            setEditing(true);
          }}
        >
          <div>
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="">{description}</p>
          </div>
          <PencilIcon className="mt-1 size-4 text-muted-foreground" />
        </button>}
    </div>
  )
}

export default EditRoleDetails