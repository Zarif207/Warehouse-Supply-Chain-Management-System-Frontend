import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { rolePermissionColumns, rolePermissions } from "../role-permissions";

export function RolePermissionsSection() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>What each role can do</CardTitle>
      </CardHeader>
      <Table className="mt-4">
        <TableHeader>
          <TableRow>
            <TableHead>Permission</TableHead>
            {rolePermissionColumns.map((column) => (
              <TableHead key={column}>{column}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rolePermissions.map((permission) => (
            <TableRow key={permission.label}>
              <TableCell className="text-title-sm">{permission.label}</TableCell>
              {permission.values.map((value, index) => (
                <TableCell
                  key={rolePermissionColumns[index]}
                  className={value === "No" ? "text-muted" : undefined}
                >
                  {value}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
