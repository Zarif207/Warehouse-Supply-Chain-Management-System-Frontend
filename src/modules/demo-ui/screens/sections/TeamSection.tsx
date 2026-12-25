"use client";

import { Users } from "lucide-react";
import { useState } from "react";
import { Link } from "@/components/navigation/Link";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScreenHeader } from "../../app/ScreenHeader";
import { members, type TMember } from "../../demo.data";
import { FilterChip } from "../../kit/FilterChip";
import { PanelHeading } from "../../kit/Headings";
import { Panel } from "../../kit/Panel";
import { Initials } from "../../kit/Rows";
import { Status, type TStatusTone } from "../../kit/Status";
import { InviteButton } from "../overlays/InviteModal";
import { MemberButton } from "../overlays/MemberDrawer";
import { ResendButton } from "../overlays/ResendModal";

export function TeamSection() {
  const [filter, setFilter] = useState<TFilter>("Everyone");
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const rows = members.filter(
    (member) =>
      matches(member, filter) && `${member.name} ${member.email}`.toLowerCase().includes(term),
  );

  return (
    <>
      <ScreenHeader
        icon={Users}
        tone="green"
        title="Team"
        below={
          <>
            <Status tone="done">7 active</Status>
            <Status tone="progress">1 invited</Status>
            <Status tone="problem">1 link expired</Status>
          </>
        }
        actions={<InviteButton />}
      />
      <Panel>
        <PanelHeading title="Everyone" count={rows.length} />
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Show">
            {filters.map((option) => (
              <FilterChip key={option} isOn={option === filter} onClick={() => setFilter(option)}>
                {option}
              </FilterChip>
            ))}
          </div>
          <Input
            type="search"
            aria-label="Search name or email"
            placeholder="Search name or email"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="lg:max-w-xs"
          />
        </div>
        <NoResultFoundWrapper data={rows} title="Nobody matches">
          <div className="@container">
            <div className="hidden @4xl:block">
              <MemberTable rows={rows} />
            </div>
            <MemberList rows={rows} />
          </div>
        </NoResultFoundWrapper>
      </Panel>
    </>
  );
}

type TMembersProps = { rows: TMember[] };

function MemberTable(props: TMembersProps) {
  return (
    <Table>
      <TableHeader className="bg-surface-soft">
        <TableRow>
          {["Person", "Role", "Approves", "Status", "Last active"].map((heading) => (
            <TableHead key={heading}>{heading}</TableHead>
          ))}
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {props.rows.map((member) => (
          <TableRow key={member.email}>
            <TableCell>
              <span className="flex items-center gap-3">
                <Initials name={member.name} />
                <span className="flex flex-col">
                  <span className="text-title-sm">
                    <MemberName member={member} />
                  </span>
                  <span className="text-muted">{member.email}</span>
                </span>
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap">
              <span className="flex flex-col">
                {member.role}
                <span className="text-muted">{member.warehouse}</span>
              </span>
            </TableCell>
            <TableCell className="whitespace-nowrap">{member.approval}</TableCell>
            <TableCell>
              <Status isInColumn tone={statusTones[member.status] ?? "neutral"}>
                {member.status}
              </Status>
            </TableCell>
            <TableCell className="whitespace-nowrap text-muted">{member.lastActive}</TableCell>
            <TableCell className="text-right">
              <MemberAction member={member} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

// The same people where the table does not fit.
function MemberList(props: TMembersProps) {
  return (
    <ul className="flex flex-col divide-y divide-hairline-soft border-t border-hairline-soft @4xl:hidden">
      {props.rows.map((member) => (
        <li key={member.email} className="flex items-start gap-3 py-4">
          <Initials name={member.name} />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-title-md">
              <MemberName member={member} />
            </p>
            <p className="text-body-sm text-muted">
              {member.role}, {member.warehouse}
            </p>
            <Status tone={statusTones[member.status] ?? "neutral"}>{member.status}</Status>
          </div>
          <MemberAction member={member} />
        </li>
      ))}
    </ul>
  );
}

// Someone who is invited has a page with the link.
function MemberName(props: { member: TMember }) {
  const { name, status } = props.member;
  if (status !== "Invited") return name;
  return (
    <Link href="/demo-ui#invitation" className="rounded-xs underline underline-offset-4">
      {name}
    </Link>
  );
}

function MemberAction(props: { member: TMember }) {
  const { member } = props;
  if (member.status === "Active") return <MemberButton member={member} />;
  return <ResendButton member={member} />;
}

const statusTones: Record<string, TStatusTone> = {
  Active: "done",
  Invited: "progress",
  Expired: "problem",
};

const filters = ["Everyone", "Managers", "Staff", "Not joined"] as const;
type TFilter = (typeof filters)[number];

function matches(member: TMember, filter: TFilter) {
  if (filter === "Managers") return member.role === "Manager";
  if (filter === "Staff") return member.role === "Staff";
  if (filter === "Not joined") return member.status !== "Active";
  return true;
}
