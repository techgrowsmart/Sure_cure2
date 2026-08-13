"use client";

import { useState } from "react";
import { useMedicalRepItems } from "@/lib/medical-representative/use-items";
import type { DemoMedicalRepContact } from "@/data/demo/medicalRep";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import SearchBar from "@/components/shared/SearchBar";
import FilterChip from "@/components/shared/FilterChip";
import Avatar from "@/components/shared/Avatar";

export default function MedicalRepContactsPage() {
  const contacts = useMedicalRepItems<DemoMedicalRepContact>("CONTACT");
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filters = ["all", "doctor", "hospital", "clinic", "pharmacy", "diagnostic-center"];

  const statusFiltered = activeFilter === "all"
    ? contacts
    : contacts.filter(c => c.type === activeFilter);
  const filteredContacts = statusFiltered.filter(contact => `${contact.name} ${contact.organization} ${contact.specialty ?? ""} ${contact.location}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="p-6">
      <PageHeader
        title="Healthcare Contacts"
        description="Manage and expand your professional healthcare network"
      />

      <div className="mb-6">
        <SearchBar navigateOnSubmit={false} value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by name, specialty, organization, or location..." />
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <FilterChip
              key={filter}
              active={activeFilter === filter}
              size="md"
              onClick={() => setActiveFilter(filter)}
            >
              {filter.replace("-", " ").charAt(0).toUpperCase() + filter.replace("-", " ").slice(1)}
            </FilterChip>
          ))}
        </div>
        <div className="text-[13px] text-[#68645C]">
          Total Contacts: <strong>{contacts.length}</strong>
        </div>
      </div>

      <Panel padding="none">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F7F3]">
              <tr>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Professional / Organization</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Category</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Location</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Relationship</th>
                <th className="text-left px-6 py-4 text-[11px] font-bold text-[#68645C] uppercase tracking-wider">Last Sync</th>
              </tr>
            </thead>
            <tbody>
              {filteredContacts.map((contact) => (
                <tr key={contact.id} className="border-t border-[#E9E4DA] hover:bg-[#F8F7F3] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={contact.image} name={contact.name} size="md" />
                      <div>
                        <span className="font-bold text-[#141716] text-[15px] group-hover:text-[#173F38] transition-colors">{contact.name}</span>
                        {contact.specialty && <p className="text-[12px] text-[#173F38] font-medium">{contact.specialty}</p>}
                        <p className="text-[11px] text-[#68645C] font-medium">{contact.organization}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#57544E] font-medium capitalize">{contact.type.replace("-", " ")}</td>
                  <td className="px-6 py-4 text-[13px] text-[#57544E]">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-[14px] h-[14px] text-[#68645C]" />
                      <span>{contact.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        contact.relationshipStatus === "excellent" ? "bg-[#065F46]" :
                        contact.relationshipStatus === "good" ? "bg-[#173F38]" :
                        contact.relationshipStatus === "fair" ? "bg-[#FEF3C7]" : "bg-[#C93635]"
                      )}></div>
                      <span className="text-[12px] font-bold text-[#141716] uppercase tracking-wider">{contact.relationshipStatus}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#57544E] font-medium">{contact.lastVisit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
